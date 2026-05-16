export default function ResumePage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-2xl font-bold mb-6">
          Resume Builder
        </h1>

        <div className="grid grid-cols-2 gap-6">

          {/* Editor */}
          <div className="border border-gray-800 p-4 rounded-lg">
            <h2 className="text-lg mb-2">Editor</h2>

            <textarea
              className="w-full h-[400px] bg-gray-900 p-3 rounded"
              placeholder="Write your resume data here..."
            />
          </div>

          {/* Preview */}
          <div className="border border-gray-800 p-4 rounded-lg">
            <h2 className="text-lg mb-2">Preview</h2>

            <div className="text-gray-400">
              Live preview will appear here
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
