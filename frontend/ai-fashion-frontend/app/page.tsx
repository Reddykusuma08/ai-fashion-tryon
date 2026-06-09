export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-6">
        AI Fashion Try-On
      </h1>

      <input
        type="file"
        className="border p-2 mb-4"
      />

      <textarea
        placeholder="Describe your dress..."
        className="border p-2 w-96 h-32 mb-4"
      />

      <button className="bg-black text-white px-6 py-2 rounded">
        Generate Dress
      </button>
    </main>
  );
}