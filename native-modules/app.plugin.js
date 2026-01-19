const { withIOSNativeModules } = require('./with-ios');
const { withAndroidNativeModules } = require('./with-android');
const path = require('path');
const fs = require('fs');

/**
 * Expo Config Plugin для регистрации нативных модулей iOS и Android
 */
const withNativeModules = (config) => {
  // iOS
  config = withIOSNativeModules(config, { getPackagePath });

  // Android
  config = withAndroidNativeModules(config, { getPackagePath });

  return config;
};

/**
 * Получает путь к пакету (работает для node_modules, workspace и локальной разработки)
 */
function getPackagePath() {
  const packageName = '@am/native-modules';

  // 1. Пытаемся использовать require.resolve для надежного определения пути
  // Это работает и для workspace, и для обычной установки
  try {
    const packageJsonPath = require.resolve(`${packageName}/package.json`);
    const packagePath = path.dirname(packageJsonPath);
    if (fs.existsSync(packagePath)) {
      return packagePath;
    }
  } catch (e) {
    // require.resolve не сработал, пробуем другие методы
  }

  // 2. Проверяем node_modules (для обычной установки)
  // Для scoped пакетов путь: node_modules/@am/native-modules
  const nodeModulesPath = path.join(process.cwd(), 'node_modules', '@am', 'native-modules');
  if (fs.existsSync(nodeModulesPath)) {
    return nodeModulesPath;
  }
  
  // 3. Проверяем workspace (yarn workspaces / npm workspaces)
  // Workspace обычно находится на уровень выше от node_modules
  const workspacePath = path.join(process.cwd(), '..', 'native-modules');
  if (fs.existsSync(workspacePath)) {
    const workspacePackageJson = path.join(workspacePath, 'package.json');
    if (fs.existsSync(workspacePackageJson)) {
      try {
        const pkg = JSON.parse(fs.readFileSync(workspacePackageJson, 'utf8'));
        if (pkg.name === packageName) {
          return workspacePath;
        }
      } catch (e) {
        // Игнорируем ошибки парсинга
      }
    }
  }

  // 4. Проверяем локальную разработку (если плагин запускается из самого пакета)
  const localPath = path.resolve(__dirname);
  if (fs.existsSync(localPath)) {
    const localPackageJson = path.join(localPath, 'package.json');
    if (fs.existsSync(localPackageJson)) {
      try {
        const pkg = JSON.parse(fs.readFileSync(localPackageJson, 'utf8'));
        if (pkg.name === packageName) {
          return localPath;
        }
      } catch (e) {
        // Игнорируем ошибки парсинга
      }
    }
  }
  
  // 5. Ищем в корне монорепо (для pnpm/yarn workspace)
  // Обычно workspace находится рядом с корневым package.json
  const rootPath = process.cwd();
  const possibleWorkspacePath = path.join(rootPath, 'native-modules');
  if (fs.existsSync(possibleWorkspacePath)) {
    const workspacePackageJson = path.join(possibleWorkspacePath, 'package.json');
    if (fs.existsSync(workspacePackageJson)) {
      try {
        const pkg = JSON.parse(fs.readFileSync(workspacePackageJson, 'utf8'));
        if (pkg.name === packageName) {
          return possibleWorkspacePath;
        }
      } catch (e) {
        // Игнорируем ошибки парсинга
      }
    }
  }
  
  return null;
}

module.exports = withNativeModules;