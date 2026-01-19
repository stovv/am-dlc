const { withXcodeProject, withDangerousMod } = require('@expo/config-plugins');
const path = require('path');
const fs = require('fs');

/**
 * iOS: копирует и регистрирует Swift и .m файлы в Xcode проект
 */
function withIOSNativeModules(config, { getPackagePath }) {
  // Сначала копируем файлы в iOS проект
  config = withDangerousMod(config, [
    'ios',
    async (config) => {
      const packagePath = getPackagePath();

      if (!packagePath || !fs.existsSync(packagePath)) {
        console.warn('[native-modules] Пакет не найден, пропускаем копирование файлов');
        return config;
      }

      const iosProjectPath = config.modRequest.platformProjectRoot;
      const targetDir = path.join(iosProjectPath, 'native-modules');

      // Создаем директорию для модулей
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }

      // Список модулей для копирования
      const modules = [
        {
          name: 'FollowLocationModule',
          swiftFile: path.join(packagePath, 'follow-location/ios/FollowLocationModule.swift'),
          objcFile: path.join(packagePath, 'follow-location/ios/FollowLocationModule.m'),
        },
        {
          name: 'HostNavigationModule',
          swiftFile: path.join(packagePath, 'navigation/ios/HostNavigationModule.swift'),
          objcFile: path.join(packagePath, 'navigation/ios/HostNavigationModule.m'),
        },
      ];

      // Копируем файлы
      modules.forEach((module) => {
        if (fs.existsSync(module.swiftFile)) {
          const targetSwift = path.join(targetDir, path.basename(module.swiftFile));
          fs.copyFileSync(module.swiftFile, targetSwift);
        }

        if (fs.existsSync(module.objcFile)) {
          const targetObjc = path.join(targetDir, path.basename(module.objcFile));
          fs.copyFileSync(module.objcFile, targetObjc);
        }
      });

      return config;
    },
  ]);

  // Затем добавляем файлы в Xcode проект
  config = withXcodeProject(config, async (config) => {
    const project = config.modResults;
    const iosProjectPath = config.modRequest.platformProjectRoot;
    const modulesDir = path.join(iosProjectPath, 'native-modules');

    if (!fs.existsSync(modulesDir)) {
      return config;
    }

    // Создаем группу для модулей
    const groupName = 'native-modules';
    const group = ensureGroupExists(project, groupName);

    // Находим все Swift и .m файлы в директории
    const files = fs.readdirSync(modulesDir);

    files.forEach((fileName) => {
      const filePath = path.join(modulesDir, fileName);
      const stat = fs.statSync(filePath);

      if (stat.isFile()) {
        if (fileName.endsWith('.swift')) {
          addSwiftFileToProject(project, filePath, group, fileName);
        } else if (fileName.endsWith('.m')) {
          addSourceFileToProject(project, filePath, group, fileName);
        }
      }
    });

    return config;
  });

  return config;
}

/**
 * Создает или возвращает существующую группу в Xcode проекте
 */
function ensureGroupExists(project, groupName) {
  // Пробуем найти существующую группу по имени
  const existingGroupKey = project.findPBXGroupKey({ name: groupName });
  if (existingGroupKey) {
    return existingGroupKey;
  }

  // Получаем ключ главной группы проекта (а не объект группы)
  const rootGroupKey = project.getFirstProject().firstProject.mainGroup;

  // Создаем новую группу и добавляем ее в корневую
  const newGroupKey = project.pbxCreateGroup(groupName);
  project.addToPbxGroup(newGroupKey, rootGroupKey);

  return newGroupKey;
}

/**
 * Добавляет Swift файл в Xcode проект
 */
function addSwiftFileToProject(project, filePath, group, fileName) {
  // Проверяем, не добавлен ли файл уже
  const existingFiles = project.pbxFileReferenceSection();
  for (const key in existingFiles) {
    const fileRef = existingFiles[key];
    if (fileRef.path === fileName || fileRef.path === filePath) {
      return; // Файл уже добавлен
    }
  }

  // Добавляем файл в проект
  const file = project.addSourceFile(filePath, null, group);
  if (file && file.fileRef) {
    // Добавляем в Build File Section
    project.addToPbxBuildFileSection(file);
    // Добавляем в Sources Build Phase
    project.addToPbxSourcesBuildPhase(file);

    // Для Swift файлов указываем правильный lastKnownFileType
    const fileRef = project.pbxFileReferenceSection()[file.fileRef];
    if (fileRef) {
      fileRef.lastKnownFileType = 'sourcecode.swift';
      fileRef.explicitFileType = undefined;
    }
  }
}

/**
 * Добавляет Objective-C файл в Xcode проект
 */
function addSourceFileToProject(project, filePath, group, fileName) {
  // Проверяем, не добавлен ли файл уже
  const existingFiles = project.pbxFileReferenceSection();
  for (const key in existingFiles) {
    const fileRef = existingFiles[key];
    if (fileRef.path === fileName || fileRef.path === filePath) {
      return; // Файл уже добавлен
    }
  }

  // Добавляем файл в проект
  const file = project.addSourceFile(filePath, null, group);
  if (file && file.fileRef) {
    project.addToPbxBuildFileSection(file);
    project.addToPbxSourcesBuildPhase(file);

    // Для Objective-C файлов указываем правильный lastKnownFileType
    const fileRef = project.pbxFileReferenceSection()[file.fileRef];
    if (fileRef) {
      fileRef.lastKnownFileType = 'sourcecode.c.objc';
      fileRef.explicitFileType = undefined;
    }
  }
}

module.exports = { withIOSNativeModules };


