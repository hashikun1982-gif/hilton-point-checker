export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold">
        Hilton Point Value Checker
      </h1>

      <p className="mt-4 text-lg">
        ヒルトンホテルのポイント価値を分析するサービス
      </p>

      <div className="mt-10 border rounded-xl p-6">
        <h2 className="text-2xl font-semibold">
          本日の高還元ホテル
        </h2>

        <div className="mt-4 space-y-4">

<div className="border rounded-lg p-4">
  <div className="text-xl font-bold">
    コンラッド東京
  </div>

  <div className="mt-2">
    必要ポイント: 95,000 pt
  </div>

  <div>
    宿泊料金: ¥87,000
  </div>

  <div className="text-green-600 font-bold mt-2">
    還元率: 0.92円/pt
  </div>
</div>

<div className="border rounded-lg p-4">
  <div className="text-xl font-bold">
    ヒルトン大阪
  </div>

  <div className="mt-2">
    必要ポイント: 70,000 pt
  </div>

  <div>
    宿泊料金: ¥57,000
  </div>

  <div className="text-blue-600 font-bold mt-2">
    還元率: 0.81円/pt
  </div>
</div>

<div className="border rounded-lg p-4">
  <div className="text-xl font-bold">
    ROKU KYOTO
  </div>

  <div className="mt-2">
    必要ポイント: 110,000 pt
  </div>

  <div>
    宿泊料金: ¥132,000
  </div>

  <div className="text-red-600 font-bold mt-2">
    還元率: 1.20円/pt
  </div>
</div>

</div>
      </div>
    </main>
  )
}

