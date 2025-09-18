const SplashScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex h-screen w-screen  items-center justify-center bg-black/50">
      <div className="animate-pulse">
        <h1>Loading...</h1>
      </div>
    </div>
  );
};

export default SplashScreen;
