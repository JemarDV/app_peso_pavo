# Pesado de Pavos (APK)

1. Crea un repositorio en GitHub y sube TODO el contenido de esta carpeta
   (incluida la carpeta oculta `.github`).
2. Ve a la pestaña **Actions** → "Compilar APK" (se ejecuta solo al subir; también puedes
   pulsar "Run workflow").
3. Cuando termine (unos 5 min), entra a la ejecución y descarga el artefacto
   **PesadoDePavos-apk** (zip con `app-debug.apk`).
4. Pasa el APK al celular, ábrelo y permite "instalar apps de orígenes desconocidos".

Para cambiar la app: edita `src.html` y vuelve a subir. Los datos se guardan en el celular (localStorage).
