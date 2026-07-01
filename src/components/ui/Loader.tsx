const Loader = () => {
  return (
    <div className="flex items-center justify-center h-[200px] w-full">
      <div className="relative w-8 h-8">
        <div className="absolute inset-0 rounded-full border-4 border-t-[#f04438] border-gray-200 animate-spin"></div>
      </div>
    </div>
  );
};

export default Loader;