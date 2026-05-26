const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 1. استكشاف وتحديد بيئة التشغيل الحالية ديناميكياً
function detectEnvironment() {
  if (process.env.TERMUX_VERSION) return 'termux';
  if (process.env.CI) return 'ci';
  if (process.platform === 'android') return 'android';
  return process.platform;
}

// 2. محرك التوجيه الذكي للملفات الثنائية (Smart Binary Resolver)
function resolveBinary(safeMode) {
  const attempts = [];
  const env = detectEnvironment();

  // المحاولة الأولى: فحص مسار node_modules المحلي (الأعلى أماناً وجودة للإنتاج)
  const localPath = path.join(process.cwd(), 'node_modules', '.bin', 'next');
  attempts.push(localPath);
  if (fs.existsSync(localPath)) {
    try {
      fs.accessSync(localPath, fs.constants.X_OK);
      return localPath;
    } catch (e) {
      // الملف موجود ولكن تنقصه صلاحيات التنفيذ
    }
  }

  // المحاولة الثانية: استخدام npx next (متوافق مع السيرفرات والـ CI والـ Safe Mode)
  attempts.push('npx next');
  if (safeMode) {
    return 'npx next';
  }

  // المحاولة الثالثة: فحص وجود next مثبت عالمياً بالنظام (في حال عدم تفعيل الوضع الآمن)
  attempts.push('global next');
  try {
    execSync('which next', { stdio: 'ignore' });
    return 'next';
  } catch (e) {
    // لم يتم العثور على الحزمة العالمية
  }

  // 3. طبقة تشخيص الأخطاء المهيأة للإنتاج في حال الفشل الفادح (Failure Isolation Layer)
  const report = {
    error: "NEXT_NOT_FOUND",
    environment: env,
    resolution_attempted: attempts,
    fix: "npm install next --save-dev && npm install"
  };

  // طباعة السجل المنظم للاستجابة بصيغة JSON على stderr للمراقبة
  process.stderr.write(JSON.stringify(report, null, 2) + '\n');
  
  return 'npx next'; // إرجاع npx كخط دفاع احتياطي آمن (Fail-Safe Fallback)
}

// قراءة معاملات تشغيل السيرفر الآمن
const safeMode = process.argv.includes('--safe-mode') || process.argv.includes('--ci-mode');
console.log(resolveBinary(safeMode));
