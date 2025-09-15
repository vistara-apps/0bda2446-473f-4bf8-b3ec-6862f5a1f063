export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            FairDraw
          </h1>
          <p className="text-xl text-white/80 mb-8">
            Thematic Blockchain-Verified Lotteries, Crafted by You
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto">
            <p className="text-white">
              Welcome to FairDraw! This is a Next.js Base Mini App for creating and participating in themed blockchain lotteries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
