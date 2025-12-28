export default function TopBar() {
  return (
    <div className="bg-gray-900 text-gray-200 text-sm">
      <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex gap-4">
          <span>Welcome To WishDigital Services! Reach us at </span>
          <span>📞 +91 98765 43210</span>
          <span>✉️ info@youragency.com</span>
        </div>

        {/* RIGHT */}
        {/* <div className="flex gap-4">
          <a href="#" className="hover:text-white">LinkedIn</a>
          <a href="#" className="hover:text-white">Instagram</a>
          <a href="#" className="hover:text-white">Twitter</a>
        </div> */}
      </div>
    </div>
  );
}
