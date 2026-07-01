export default function Home() {
  return (
    <main className="min-h-screen bg-orange-50">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 bg-red-600 text-white">
        <h1 className="text-3xl font-bold">🍕 Kashan Pizza</h1>

        <div className="space-x-6">
          <a href="#">Home</a>
          <a href="#">Menu</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-32">
        <h2 className="text-6xl font-bold text-red-600">
          Welcome to Kashan Pizza 🍕
        </h2>

        <p className="mt-6 text-xl text-gray-700">
          Fresh • Delicious • Fast Delivery
        </p>

        <button className="mt-8 bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700">
          Order Now
        </button>
      </section>

      {/* Menu Section */}
      <section className="py-20 px-10 bg-white">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-10">
          Our Menu
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-orange-100 p-6 rounded-xl shadow text-center">
            <h3 className="text-2xl font-bold">🍕 Chicken Fajita</h3>
            <p className="mt-3 text-gray-600">
              Loaded with chicken, cheese & fajita sauce.
            </p>
            <p className="mt-4 text-red-600 font-bold text-xl">
              Rs. 1,499
            </p>
          </div>

          <div className="bg-orange-100 p-6 rounded-xl shadow text-center">
            <h3 className="text-2xl font-bold">🍕 Pepperoni Pizza</h3>
            <p className="mt-3 text-gray-600">
              Fresh pepperoni with extra mozzarella cheese.
            </p>
            <p className="mt-4 text-red-600 font-bold text-xl">
              Rs. 1,699
            </p>
          </div>

          <div className="bg-orange-100 p-6 rounded-xl shadow text-center">
            <h3 className="text-2xl font-bold">🍕 Veggie Pizza</h3>
            <p className="mt-3 text-gray-600">
              Fresh vegetables with delicious cheese.
            </p>
            <p className="mt-4 text-red-600 font-bold text-xl">
              Rs. 1,299
            </p>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-10 bg-orange-50">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-8">
          About Kashan Pizza
        </h2>

        <div className="max-w-3xl mx-auto text-center text-lg text-gray-700">
          <p>
            Welcome to <strong>Kashan Pizza</strong>, where every pizza is made
            with fresh ingredients, premium cheese, and delicious toppings.
          </p>

          <p className="mt-6">
            Whether you're dining with family, hanging out with friends, or ordering
            at home, we are committed to serving hot, fresh, and tasty pizzas every day.
          </p>
        </div>
      </section>
{/* Contact Section */}
<section className="py-20 bg-red-600 text-white text-center">
  <h2 className="text-4xl font-bold">Contact Us</h2>

  <p className="mt-6 text-xl">
    📍 Jhamra Chowk
  </p>

  <p className="mt-2 text-xl">
    🕒 11:00 AM – 11:00 PM
  </p>

  <p className="mt-2 text-xl">
    📞 Phone Number Coming Soon
  </p>

<a
  href="https://wa.me/923001234567"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-8 bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
>
  Order on WhatsApp
</a>
</section>
    </main>
  );
}
