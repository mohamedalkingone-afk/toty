import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// الموقع الأصلي بيستخدم مكوّن FileCard من مكتبة خاصة.
// هنا بنوجّه الاسم ده على ملف صغير محلي بيعمل نفس الشكل، عشان المشروع يشتغل عندك عادي.
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@instinct/files': new URL('./src/local-kit.tsx', import.meta.url).pathname,
        },
    },
});
