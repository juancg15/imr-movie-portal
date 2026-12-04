/*
 * Author: Juan Garcia
 * Date: December 4, 2026
 * Description:
 * This component displays company and contact information.
 * It uses static information and requires no user input.
 * It provides consistent branding across the website.
 * The output is a responsive website footer.
 */

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-800 px-8 py-8">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-6">

        <div>
          <h2 className="text-xl font-bold text-yellow-400 mb-2">
            IMR Movies
          </h2>

          <p>Your online movie information portal.</p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-2">
            Contact Information
          </h3>

          <p>Email: info@imrmovies.example</p>
          <p>Calgary, Alberta, Canada</p>
        </div>

      </div>

      <p className="text-center text-sm mt-8">
        © 2026 IMR Movies. All rights reserved.
      </p>
    </footer>
  );
}