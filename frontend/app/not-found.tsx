export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center px-[7.5%] text-center">
        <div>
          <h1 className="text-3xl font-bold mb-4">Oops!</h1>
          <p>
            Looks like this link did not match one of our pages. Did you want to return to the <a href="/" className="text-green-600 underline">Home Page</a>?
          </p>
        </div>
      </div>
    </div>
  );
}