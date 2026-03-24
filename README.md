# Copy Resource Path

Extensión para Cursor/VS Code que copia el path con notación de punto del key bajo el cursor en archivos de i18n.

## Ejemplo

Dado un archivo `es.ts` con la siguiente estructura:

```typescript
accounts: {
  accountDetails: {
    detail: {
      details: {
        credit: {
          bankCode: 'Código del banco ordenante',
        }
      }
    }
  }
}
```

Al pararte en la línea de `bankCode` y ejecutar el comando, se copia al portapapeles:

```
accounts.accountDetails.detail.details.credit.bankCode
```

## Instalación

1. Abrí Cursor
2. Presioná `Ctrl+Shift+P` y escribí `Extensions: Install from VSIX...`
3. Seleccioná el archivo `copy-resource-path-0.0.1.vsix`
4. Reiniciá Cursor cuando te lo solicite

## Uso

La extensión solo se activa en archivos llamados `en.ts` o `es.ts`.

| Método | Acción |
|---|---|
| Clic derecho → **Copy Resource Path** | Menú contextual del editor |
| `Ctrl+Alt+C` / `Cmd+Alt+C` | Atajo de teclado |

Una vez ejecutado, se muestra una notificación con el path copiado y queda disponible en el portapapeles para pegar donde necesites.

## Cómo funciona

El algoritmo lee la indentación del archivo para construir el path:

1. Detecta el key en la línea actual con el patrón `clave: valor`
2. Recorre hacia atrás buscando keys con menor indentación (los padres)
3. Se detiene al llegar al nivel raíz del objeto, omitiendo el wrapper del archivo
4. Une todos los keys recolectados con `.`

## Compilar desde el código fuente

Requiere [Node.js](https://nodejs.org) y [npm](https://www.npmjs.com).

```bash
npm install
npx tsc -p ./
```

Para regenerar el `.vsix`:

```bash
npm install -g @vscode/vsce
vsce package --no-dependencies
```
