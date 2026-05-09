# Unit testing reference — RN template

مرجع تقني لكيفية عمل **اختبارات الوحدة والتكامل** (Jest + React Native Testing Library) داخل هذا المشروع. لا يغطي **Detox** ولا **Maestro** (اختبارات E2E منفصلة).

---

## 1. نظرة عامة

| الطبقة | الأداة | الغرض |
|--------|--------|--------|
| تشغيل الاختبارات | [Jest](https://jestjs.io/) 29 | Runner + assertions |
| بيئة React Native / Expo | [jest-expo](https://docs.expo.dev/develop/unit-testing/) | إعداد افتراضي قريب من Metro |
| رندر المكوّنات | [@testing-library/react-native](https://callstack.github.io/react-native-testing-library/) | استعلامات تشبه المستخدم (`screen`, `fireEvent`, …) |
| محاكاة HTTP | [MSW](https://mswjs.io/) 2 | اعتراض طلبات الشبكة في الاختبار |

**جذر المشروع (`<rootDir>`):** جذر الريبو (حيث `package.json`).

---

## 2. أوامر التشغيل

```bash
npm run test        # كل الاختبارات + تقرير تغطية (coverage)
npm run test:watch  # إعادة التشغيل عند تغيير الملفات
npm run test:ci     # مناسب لـ CI: --ci --runInBand
```

تشغيل ملف أو نمط واحد:

```bash
npx jest src/__tests__/unit/taskUtils.test.ts
npx jest --testPathPattern=LoginForm
```

---

## 3. تسلسل التهيئة (Pipeline)

عند تشغيل Jest يحدث التالي **بهذا الترتيب**:

1. **`setupFiles`** (من `jest-expo` + مشروعنا)  
   - يشغّل أولاً: [`src/__tests__/nitroFetchMock.ts`](../src/__tests__/nitroFetchMock.ts)  
   - يعرّف `jest.mock(...)` لـ **قبل** تحميل الوحدات الأصلية:
     - `react-native-nitro-fetch`
     - `react-native-device-info`  
   → يمنع اعتماد الاختبارات على Turbo Modules / Native غير الموجودة في Node.

2. **`setupFilesAfterEnv`**  
   - [`src/__tests__/setup.ts`](../src/__tests__/setup.ts):
     - يحمّل `@testing-library/jest-native/extend-expect`
     - يشغّل **MSW** `server.listen` / `resetHandlers` / `close`
     - يضع mocks لـ `@react-native-async-storage/async-storage` و `expo-secure-store`
     - يصدّر **`createTestQueryClient()`** لاستخدامه في الاختبارات

3. **تحميل ملفات الاختبار** حسب `testMatch` في `jest.config.ts`.

---

## 4. مرجع `jest.config.ts`

الملف: [`jest.config.ts`](../jest.config.ts).

| الإعداد | الوظيفة |
|---------|---------|
| `...expoPreset` | نسخ كامل إعداد **jest-expo** (ليست مجرد `preset: 'jest-expo'`) حتى نتمكن من **توسيع** `transform` و`moduleNameMapper` دون فقدان preset |
| `setupFiles` | إعدادات قبل بيئة الاختبار؛ يُضاف `nitroFetchMock.ts` بعد إعداد Expo |
| `setupFilesAfterEnv` | `src/__tests__/setup.ts` |
| `testMatch` | `**/__tests__/**/*.test.{ts,tsx}` و `**/src/**/*.test.{ts,tsx}` |
| `moduleNameMapper['^msw$']` / `['^msw/node$']` | توجيه إلى **`node_modules/msw/lib/...`** (CJS) لتفادي حل `exports` لبيئة `react-native` ومسارات `src/` غير المناسبة لـ Jest |
| `transform['^.+\\.mjs$']` | تمرير ملفات `.mjs` (مثل سلسلة اعتمادات MSW) عبر **babel-jest** مثل باقي المشروع |
| `transformIgnorePatterns` | قائمة استثناءات: حزم داخل `node_modules` **يُسمح** بتحويلها (MSW، rettime، immer، zustand، …) لأنها ESM أو تحتاج Babel |

> **ملاحظة:** `jest-expo` يطبّق `transform` على `.[jt]sx?$` فقط؛ بدون قاعدة `.mjs` وبعض الاستثناءات، MSW 2 يفشل بـ `import` / `export` في Node.

---

## 5. هيكل مجلدات الاختبار

```text
src/__tests__/
├── setup.ts              # بعد البيئة: MSW + mocks عامة + createTestQueryClient
├── nitroFetchMock.ts     # قبل البيئة: Nitro + DeviceInfo
├── mocks/
│   ├── server.ts         # setupServer(...handlers)
│   ├── handlers.ts       # مسارات MSW (مثلاً GET todos)
│   └── mockData.ts       # بيانات وهمية للـ API
├── utils/
│   └── testUtils.tsx     # renderWithProviders (QueryClient + NavigationContainer)
├── unit/                 # اختبارات منطق / store / utils
└── integration/          # شاشات مع mocks للـ hooks / navigation

src/features/.../**/*.test.tsx   # اختبارات بجانب الميزة (co-located)
```

---

## 6. قواعد تسمية الملفات

| النمط | مثال |
|--------|------|
| تحت `__tests__` | `src/__tests__/unit/taskUtils.test.ts` |
| بجانب الكود | `src/features/auth/components/LoginForm.test.tsx` |

يجب أن ينتهي الاسم بـ `.test.ts` أو `.test.tsx` ليطابق `testMatch`.

---

## 7. MSW (Mock Service Worker)

- **الخادم:** [`src/__tests__/mocks/server.ts`](../src/__tests__/mocks/server.ts) يستورد `setupServer` من `msw/node` ويمرّر `handlers`.
- **المعالجات:** [`handlers.ts`](../src/__tests__/mocks/handlers.ts) — أضف مسارات الـ API الخاصة بمشروعك (مثال وهمي: `GET https://example.com/health`).
- **الدورة الحياة** (في `setup.ts`):
  - `beforeAll` → `server.listen()`
  - `afterEach` → `server.resetHandlers()` (بعد كل اختبار)
  - `afterAll` → `server.close()`

لإضافة endpoint جديد للاختبارات: عرّف handler في `handlers.ts` أو استخدم `server.use(...)` داخل اختبار معيّن ثم تأكد من عدم كسر باقي الـ suite.

تأكد أن **عنوان الـ URL في التطبيق** يطابق ما في الـ handlers (نفس الـ base URL والمسار).

---

## 8. Mocks ثابتة (Native / Expo)

| الوحدة | المكان | السبب |
|--------|--------|--------|
| `react-native-nitro-fetch` | `nitroFetchMock.ts` | لا يوجد Nitro native في بيئة Jest |
| `react-native-device-info` | `nitroFetchMock.ts` | يتجنب `NativeEventEmitter` بدون native module |
| `@react-native-async-storage/async-storage` | `setup.ts` | mock رسمي من الحزمة |
| `expo-secure-store` | `setup.ts` | دوال `jest.fn()` بسيطة |

لإضافة mock عام آخر يحتاج **تحميل مبكر** (قبل استيراد الوحدة): ضعه في `nitroFetchMock.ts` أو ملف جديد تُضاف مساره إلى `setupFiles` **قبل** أو **بعد** عناصر Expo حسب الحاجة.

---

## 9. React Query وواجهات المستخدم

- **`createTestQueryClient()`** (من `setup.ts`): `QueryClient` مع `queries.retry: false` لتقليل التذبذب في الاختبارات.
- **`renderWithProviders`** ([`testUtils.tsx`](../src/__tests__/utils/testUtils.tsx)): يلف الواجهة بـ `QueryClientProvider` + `NavigationContainer` للشاشات التي تحتاج تنقّلًا.

عند اختبار شاشة تعتمد على **hook يستدعي API حقيقي**:

- إمّا الاعتماد على **MSW** (مسار سعيد)، أو
- **`jest.mock('@features/.../useTasks')`** (أو ما يعادله) وإرجاع `{ data, isLoading, error }` متسق مع التطبيق.

> **`useTasks` vs `useTasksQuery`:** شاشة مثل `TaskListScreen` تستورد **`useTasks`** وليس `useTasksQuery` مباشرة؛ الـ mock يجب أن يستهدف الوحدة الفعلية المستوردة.

---

## 10. `jest.mock` — قاعدة المتغيرات

داخل مصنع `jest.mock('module', () => ({ ... }))` **لا يُسمح** بالإشارة لمتغيرات من نطاق خارجي غير آمنة.

- مسموح: أسماء تبدأ بـ **`mock`** (مثل `mockMutateAsync`) — انظر [`AddTask.test.tsx`](../src/__tests__/integration/AddTask.test.tsx).

---

## 11. `testID` وإمكانية الوصول

- بعض الاختبارات تستخدم **`testID`** (مثل `loading-spinner` على [`AppLoading`](../src/shared/components/AppLoading/AppLoading.tsx)) لاستقرار الاستعلامات.
- يُفضّل عدم الإفراط في `testID`؛ استخدم أولاً نصوصًا ودورًا (`accessibilityRole`) حيث يناسب.

---

## 12. استكشاف أخطاء شائعة

| العرض | سبب محتمل | اتجاه |
|--------|------------|--------|
| `Cannot find module 'msw/node'` | حل `exports` لـ RN | التأكد من `moduleNameMapper` في `jest.config.ts` |
| `Unexpected token 'export'` داخل `node_modules` | ESM غير مُحوّل | التأكد من وجود الحزمة ضمن `transformIgnorePatterns` والـ `transform` لـ `.mjs` |
| `NitroModules` / native module | استيراد كود يعتمد على Turbo | التأكد من `nitroFetchMock.ts` في `setupFiles` |
| `NativeEventEmitter` / `device-info` | نفس السبب | mock في `nitroFetchMock.ts` |
| فشل اختبار يتوقع بيانات من الشبكة | URL لا يطابق MSW أو handler ناقص | راجع `handlers.ts` ومتغيرات البيئة في الاختبار |

---

## 13. علاقة هذا المستند بباقي الاختبارات

| النوع | الموقع | الأداة |
|--------|--------|--------|
| Unit / Integration (هذا المستند) | `src/**/*.test.*`, `src/__tests__` | Jest + RTL |
| E2E | `e2e/` | Detox (+ `e2e/jest.config.js`) |
| E2E | `.maestro/` | Mobile Maestro CLI |

لا تخلط إعدادات Jest: **`jest.config.ts`** للتطبيق فقط؛ **`e2e/jest.config.js`** خاص بـ Detox.

---

## 14. مراجع خارجية

- [Expo: Unit testing](https://docs.expo.dev/develop/unit-testing/)
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/docs/start/intro)
- [MSW: Node (Jest)](https://mswjs.io/docs/integrations/node)
- [TanStack Query: Testing](https://tanstack.com/query/latest/docs/framework/react/guides/testing)
