const { withDangerousMod } = require('@expo/config-plugins');
const path = require('path');
const fs = require('fs');

/**
 * Android: копирует Java/Kotlin исходники модулей в android/app/src/main/java
 * и подключает пакет AmNativeModulesPackage в MainApplication (java/kt).
 */
function withAndroidNativeModules(config, { getPackagePath }) {
  return withDangerousMod(config, [
    'android',
    async (config) => {
      const packagePath = getPackagePath();

      if (!packagePath || !fs.existsSync(packagePath)) {
        console.warn('[native-modules] Пакет не найден, пропускаем Android настройку');
        return config;
      }

      const androidProjectPath = config.modRequest.platformProjectRoot;
      const appJavaRoot = path.join(androidProjectPath, 'app', 'src', 'main', 'java');
      const appPackageDir = path.join(appJavaRoot, 'com', 'am', 'nativemodules');

      if (!fs.existsSync(appJavaRoot)) {
        console.warn('[native-modules] Не найден android/app/src/main/java, пропускаем Android настройку');
        return config;
      }

      // 1) Копируем исходники модулей
      // Файлы хранятся прямо в `*/android/*.java` и при установке раскладываются в нужные подпапки пакета.
      fs.mkdirSync(appPackageDir, { recursive: true });

      const filesToCopy = [
        {
          src: path.join(packagePath, 'follow-location', 'android', 'FollowLocationModule.java'),
          dest: path.join(appPackageDir, 'FollowLocationModule.java'),
        },
        {
          src: path.join(packagePath, 'navigation', 'android', 'HostNavigationModule.java'),
          dest: path.join(appPackageDir, 'HostNavigationModule.java'),
        },
        {
          src: path.join(packagePath, 'navigation', 'android', 'AmNativeModulesPackage.java'),
          dest: path.join(appPackageDir, 'AmNativeModulesPackage.java'),
        },
      ];

      filesToCopy.forEach(({ src, dest }) => {
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest);
        }
      });

      // 2) Патчим MainApplication (java/kt) чтобы подключить AmNativeModulesPackage
      const mainApplicationPath = findMainApplicationFile(appJavaRoot);
      if (!mainApplicationPath) {
        console.warn('[native-modules] MainApplication.java/kt не найден, пакет не подключен автоматически');
        return config;
      }

      const ext = path.extname(mainApplicationPath);
      const original = fs.readFileSync(mainApplicationPath, 'utf8');
      let updated = original;

      if (ext === '.java') {
        updated = patchMainApplicationJava(updated);
      } else if (ext === '.kt') {
        updated = patchMainApplicationKotlin(updated);
      }

      if (updated !== original) {
        fs.writeFileSync(mainApplicationPath, updated, 'utf8');
      }

      return config;
    },
  ]);
}

function findMainApplicationFile(appJavaRoot) {
  const candidates = [];

  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        if (entry.name === 'MainApplication.java' || entry.name === 'MainApplication.kt') {
          candidates.push(full);
        }
      }
    }
  }

  walk(appJavaRoot);

  // На всякий случай — берём первый найденный
  return candidates[0] ?? null;
}

function patchMainApplicationJava(contents) {
  const importLine = 'import com.am.nativemodules.AmNativeModulesPackage;';

  // 1) import
  if (!contents.includes(importLine)) {
    // вставим после последнего import
    const importRegex = /(^import .+;\s*$)/gm;
    const matches = [...contents.matchAll(importRegex)];
    if (matches.length > 0) {
      const last = matches[matches.length - 1];
      const insertAt = (last.index ?? 0) + last[0].length;
      contents = contents.slice(0, insertAt) + '\n' + importLine + contents.slice(insertAt);
    } else {
      // fallback: после package
      const pkgRegex = /(^package .+;\s*$)/m;
      const m = contents.match(pkgRegex);
      if (m && typeof m.index === 'number') {
        const insertAt = m.index + m[0].length;
        contents = contents.slice(0, insertAt) + '\n\n' + importLine + contents.slice(insertAt);
      }
    }
  }

  // 2) Добавляем new AmNativeModulesPackage() в getPackages
  if (contents.includes('new AmNativeModulesPackage()')) {
    return contents;
  }

  // Популярный шаблон: List<ReactPackage> packages = new PackageList(this).getPackages();
  // packages.add(new MyPackage());
  const packageListRegex = /List<ReactPackage>\s+packages\s*=\s*new\s+PackageList\(this\)\.getPackages\(\);\s*/m;
  const pkgMatch = contents.match(packageListRegex);
  if (pkgMatch && typeof pkgMatch.index === 'number') {
    const insertAt = pkgMatch.index + pkgMatch[0].length;
    return (
      contents.slice(0, insertAt) +
      '    packages.add(new AmNativeModulesPackage());\n' +
      contents.slice(insertAt)
    );
  }

  // Fallback: ищем return packages;
  const returnPackagesRegex = /return\s+packages\s*;\s*/m;
  const r = contents.match(returnPackagesRegex);
  if (r && typeof r.index === 'number') {
    const insertAt = r.index;
    return (
      contents.slice(0, insertAt) +
      '    packages.add(new AmNativeModulesPackage());\n    ' +
      contents.slice(insertAt)
    );
  }

  return contents;
}

function patchMainApplicationKotlin(contents) {
  const importLine = 'import com.am.nativemodules.AmNativeModulesPackage';

  // 1) import
  if (!contents.includes(importLine)) {
    const importRegex = /(^import .+\s*$)/gm;
    const matches = [...contents.matchAll(importRegex)];
    if (matches.length > 0) {
      const last = matches[matches.length - 1];
      const insertAt = (last.index ?? 0) + last[0].length;
      contents = contents.slice(0, insertAt) + '\n' + importLine + contents.slice(insertAt);
    } else {
      const pkgRegex = /(^package .+\s*$)/m;
      const m = contents.match(pkgRegex);
      if (m && typeof m.index === 'number') {
        const insertAt = m.index + m[0].length;
        contents = contents.slice(0, insertAt) + '\n\n' + importLine + contents.slice(insertAt);
      }
    }
  }

  // 2) add package to PackageList(this).packages.apply { ... }
  if (contents.includes('AmNativeModulesPackage()')) {
    return contents;
  }

  const applyRegex = /PackageList\(this\)\.packages\.apply\s*\{\s*/m;
  const m = contents.match(applyRegex);
  if (m && typeof m.index === 'number') {
    const insertAt = m.index + m[0].length;
    return contents.slice(0, insertAt) + '\n      add(AmNativeModulesPackage())\n    ' + contents.slice(insertAt);
  }

  return contents;
}

module.exports = { withAndroidNativeModules };


