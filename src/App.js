function App() {
  return <Everything />;
}

export default App;

function Everything() {
  return (
    <div className="text-grey-600 phont-nunito grid md:grid-cols-3">
      <div className="md:col-span-1 flex md:justify-end">
        <nav>
          <div>
            <h1 className="text-bold uppercase p-4 border-b border-gray-100">
              <a href="/">Food</a>
            </h1>
          </div>
          <ul>
            <li>
              <a href="#">
                <span className="text-grey-700">home</span>
              </a>
            </li>
            <li>
              <a href="#">
                <span>about</span>
              </a>
            </li>
            <li>
              <a href="#">
                <span>contact</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <main className="px-16 py-6 md:col-span-2">
        <div className="flex sm:justify-center lg:justify-end gap-4">
          <a
            href="#"
            className="text-primary btn md:border-2 border-primary-500 hover:bg-primary hover:text-white"
          >
            log in
          </a>
          <a
            href="#"
            className="btn text-red-500 md:border-2 border-primary-500"
          >
            sign up
          </a>
        </div>
        <div className="flex items-center">
          <div className="bg-green-700 w-3 h-3"></div>
          <div className="bg-red-300 w-2 h-2"></div>
          <div className="bg-blue-500 w-5 h-5"></div>
        </div>
        <header>
          <h2 className="text-6xl text-semibold">recipes</h2>
          <h3 className="text-2xl text-semibold">for me</h3>
        </header>
        <div>
          <h4 className="text-bold mt-12 pb-2 border-b border-gray-400">
            latest ones
          </h4>
          <div className="mt-8 grid lg:grid-cols-2 ">
            <div className="card">
              <img
                src="kajdhvb.jpg"
                alt="whatever you want"
                className="w-full"
              />
              <div className="m-4">
                <span className="font-bold">5 bean chilly</span>
                <span className="block">by me</span>
              </div>
              <div className="badge">
                <span>1-hour</span>
              </div>
            </div>
            <div className="card">
              <img
                src="kajdhvb.jpg"
                alt="whatever you want"
                className="w-full"
              />
              <div className="m-4">
                <span className="font-bold">5 bean chilly</span>
                <span className="block">by me</span>
              </div>
              <div className="badge">
                <span>1-hour</span>
              </div>
            </div>
          </div>
          <h4 className="text-bold mt-12 pb-2 border-b">most popular</h4>
          <div className="mt-8"></div>
          <div>
            <div className="flex justify-center">
              <button className="bg-secondary-100 text-secondary-200 btn">
                load more
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
