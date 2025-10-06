# 📧 Configuración de Email para PowerStore

## 🚀 Configuración Rápida

### 1. Configurar Gmail (Recomendado)

1. **Ve a tu cuenta de Google**: [myaccount.google.com](https://myaccount.google.com)
2. **Activa la verificación en 2 pasos** (si no está activada):
   - Seguridad → Verificación en 2 pasos
3. **Genera una contraseña de aplicación**:
   - Seguridad → Contraseñas de aplicaciones
   - Selecciona "Mail" y genera una nueva contraseña
   - **Copia esta contraseña** (la necesitarás)

### 2. Configurar el Proyecto

1. **Abre el archivo**: `src/config/emailConfig.ts`
2. **Cambia estos valores**:
   ```typescript
   auth: {
     user: 'tu-email@gmail.com', // ← Tu email de Gmail
     pass: 'tu-app-password'      // ← La contraseña de aplicación que copiaste
   }
   ```

### 3. Probar el Sistema

1. **Ejecuta el proyecto**: `npm run dev`
2. **Ve a**: Crear cuenta
3. **Llena el formulario** con un email real
4. **Revisa tu email** (y spam) para el código de verificación

## 🔧 Alternativas de Email

### Outlook/Hotmail
```typescript
service: 'hotmail',
auth: {
  user: 'tu-email@outlook.com',
  pass: 'tu-contraseña'
}
```

### Yahoo
```typescript
service: 'yahoo',
auth: {
  user: 'tu-email@yahoo.com',
  pass: 'tu-contraseña'
}
```

### SendGrid (Profesional)
```typescript
// Instalar: npm install @sendgrid/mail
import sgMail from '@sendgrid/mail';
sgMail.setApiKey('tu-api-key');
```

## 🐛 Solución de Problemas

### Error: "Invalid login"
- ✅ Verifica que la verificación en 2 pasos esté activada
- ✅ Usa la contraseña de aplicación, no tu contraseña normal
- ✅ Verifica que el email sea correcto

### Error: "Connection timeout"
- ✅ Verifica tu conexión a internet
- ✅ Intenta con otro servicio de email

### No llegan los emails
- ✅ Revisa la carpeta de spam
- ✅ Verifica que el email esté bien escrito
- ✅ Espera unos minutos (puede tardar)

## 📱 Para Producción

En producción, usa servicios profesionales como:
- **SendGrid** (recomendado)
- **Mailgun**
- **Amazon SES**
- **Postmark**

## 🎯 Funcionalidades Implementadas

✅ **Verificación por email** con código de 6 dígitos  
✅ **Timer de expiración** (10 minutos)  
✅ **Reenvío de código**  
✅ **Diseño responsive**  
✅ **Manejo de errores**  
✅ **Auto-login después de verificación**  

¡Tu sistema de verificación por email está listo! 🎉
