# DLC projects example for AM

RND ReactNative внутри нативного аппа

## Для локлаьного запуска без разработки

1. Установка зависимостей - ```yarn```
2. Потребуется docker, после запусти
   ```yarn run-storage```
3. Установить зависимости ios
   ```cd ./native/ios; pod install```
4. Открыть проект ios в Xcode - ```open -a /Applicaitons/Xcode.app ./native/ios/alfamob.xcworkspace```
5. Собираем и устанавливаем на симулятр 🚀


## Разработка DLC

1. Скопировать и переименовать темплейт из папки ```./dlc/templates```
2. Если планируется разработка внутри этого репозитория, то добавить в workspaces общего package.json путь до проекта
3. Установить зависимости и запустить локальную разработку ```yarn; yarn ios```

## Сборка DLC и добавление его в натив
1. Запустить `yarn build`
2. Открыть папку `dist/_expo/static/js`
3. Скопировать `.hbc` файлы в `/dest` под новым названием (например `dest/ios/<имя проекта>.hbc`)
4. Добавить ссылку на проект в натив ios-а
   ```swift
   // ContentView.swift
   //...
   CategoriesSection(categories: [
       //...
       Category(name: "Мини Апп", percentage: "20%", icon: "airplane", color: .red, bundleUrl: "http://127.0.0.1:80/ios/<имя проекта>.hbc", sheet: categoriesUseSheet),
   ])
   //...
   ```
5. Собрать нативный проект и запустить на симуляторе 🚀

[Превью работы](./preview.mov)