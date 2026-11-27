function Header({ titulo }) {
  return (
    <header className="bg-red-600 p-6 text-center shadow-md">
      <h1 className="text-3xl font-bold text-white">{titulo}</h1>
    </header>
  );
}

export default Header;
