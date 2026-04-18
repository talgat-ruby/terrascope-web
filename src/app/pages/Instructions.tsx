import { useNavigate } from 'react-router';
import { ArrowLeft, Download, FolderGit, Terminal, CheckSquare, FileJson, Image as ImageIcon, Code } from 'lucide-react';

export function Instructions() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-gray-100">
      {/* Header */}
      <div className="bg-[#13182B] border-b border-gray-800 px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/results')}
            className="w-10 h-10 flex items-center justify-center hover:bg-[#1A2036] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </button>
          <div>
            <h1 className="text-xl text-gray-200">Export & Workflow Guide</h1>
            <p className="text-sm text-gray-400">Figma to Cursor integration</p>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-4xl mx-auto">
        {/* Section 1: Export from Figma */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center">
              <Download className="w-6 h-6 text-[#06B6D4]" />
            </div>
            <h2 className="text-2xl text-gray-200">1. Export Assets from Figma</h2>
          </div>

          <div className="space-y-4 ml-15">
            <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
              <h3 className="text-lg text-gray-200 mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-[#06B6D4]" />
                Export Images (PNG/SVG)
              </h3>
              <ol className="space-y-3 list-decimal list-inside text-gray-400">
                <li>Select the frames or components you want to export</li>
                <li>Right-click → Export → PNG (or SVG for vectors)</li>
                <li>Choose resolution: 1x for web, 2x for retina displays</li>
                <li>Click Export and save to your project's <code className="px-2 py-1 bg-[#1A2036] rounded text-[#06B6D4] text-sm">public/images</code> folder</li>
              </ol>
            </div>

            <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
              <h3 className="text-lg text-gray-200 mb-4 flex items-center gap-2">
                <FileJson className="w-5 h-5 text-[#06B6D4]" />
                Export Design Tokens (JSON)
              </h3>
              <ol className="space-y-3 list-decimal list-inside text-gray-400">
                <li>Use a Figma plugin like "Design Tokens" or "Tokens Studio"</li>
                <li>Export colors, typography, spacing as JSON</li>
                <li>Save to <code className="px-2 py-1 bg-[#1A2036] rounded text-[#06B6D4] text-sm">src/tokens/design-tokens.json</code></li>
                <li>Import tokens into your Tailwind config or CSS variables</li>
              </ol>
            </div>

            <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
              <h3 className="text-lg text-gray-200 mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-[#06B6D4]" />
                Export to Code (React)
              </h3>
              <ol className="space-y-3 list-decimal list-inside text-gray-400">
                <li>Use Figma's built-in "Inspect" panel (right sidebar)</li>
                <li>Copy CSS properties for spacing, colors, typography</li>
                <li>Or use plugins like "Anima" or "Figma to Code" for React components</li>
                <li>Paste into your <code className="px-2 py-1 bg-[#1A2036] rounded text-[#06B6D4] text-sm">src/components</code> folder</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Section 2: Copy to Cursor */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center">
              <Terminal className="w-6 h-6 text-[#06B6D4]" />
            </div>
            <h2 className="text-2xl text-gray-200">2. Integrate with Cursor</h2>
          </div>

          <div className="space-y-4 ml-15">
            <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
              <h3 className="text-lg text-gray-200 mb-4">Setup Project</h3>
              <div className="bg-[#0A0E1A] border border-gray-800 rounded-lg p-4 font-mono text-sm text-gray-300">
                <div className="text-gray-500"># Clone or create your project</div>
                <div>git clone your-repo-url</div>
                <div>cd your-project</div>
                <div className="mt-3 text-gray-500"># Install dependencies</div>
                <div>npm install</div>
                <div className="mt-3 text-gray-500"># Start dev server</div>
                <div>npm run dev</div>
              </div>
            </div>

            <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
              <h3 className="text-lg text-gray-200 mb-4">Add Exported Assets</h3>
              <ol className="space-y-3 list-decimal list-inside text-gray-400">
                <li>Place exported PNGs/SVGs in <code className="px-2 py-1 bg-[#1A2036] rounded text-[#06B6D4] text-sm">public/images/</code></li>
                <li>Update component imports to reference new assets</li>
                <li>Add design tokens to your Tailwind config</li>
                <li>Test responsiveness and styling</li>
              </ol>
            </div>

            <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
              <h3 className="text-lg text-gray-200 mb-4">Using Cursor AI</h3>
              <ol className="space-y-3 list-decimal list-inside text-gray-400">
                <li>Open Cursor and press <kbd className="px-2 py-1 bg-[#1A2036] rounded text-[#06B6D4] text-sm">Cmd+K</kbd> (Mac) or <kbd className="px-2 py-1 bg-[#1A2036] rounded text-[#06B6D4] text-sm">Ctrl+K</kbd> (Windows)</li>
                <li>Describe the Figma design you want to implement</li>
                <li>Cursor will generate React components based on your description</li>
                <li>Reference exported images: "Use the hero image from public/images/hero.png"</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Section 3: Git PR Workflow */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center">
              <FolderGit className="w-6 h-6 text-[#06B6D4]" />
            </div>
            <h2 className="text-2xl text-gray-200">3. Git Pull Request Workflow</h2>
          </div>

          <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6 ml-15">
            <div className="space-y-4">
              <label className="flex items-start gap-3 p-3 bg-[#1A2036] rounded-lg hover:bg-[#1A2036]/70 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-[#06B6D4]" />
                <div className="flex-1">
                  <div className="text-gray-200 mb-1">Create feature branch</div>
                  <code className="text-sm text-gray-400">git checkout -b feature/figma-integration</code>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-[#1A2036] rounded-lg hover:bg-[#1A2036]/70 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-[#06B6D4]" />
                <div className="flex-1">
                  <div className="text-gray-200 mb-1">Add and commit changes</div>
                  <code className="text-sm text-gray-400">git add .</code><br />
                  <code className="text-sm text-gray-400">git commit -m "feat: integrate Figma designs"</code>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-[#1A2036] rounded-lg hover:bg-[#1A2036]/70 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-[#06B6D4]" />
                <div className="flex-1">
                  <div className="text-gray-200 mb-1">Push to remote</div>
                  <code className="text-sm text-gray-400">git push origin feature/figma-integration</code>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-[#1A2036] rounded-lg hover:bg-[#1A2036]/70 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-[#06B6D4]" />
                <div className="flex-1">
                  <div className="text-gray-200 mb-1">Create Pull Request on GitHub</div>
                  <div className="text-sm text-gray-400">Go to your repo → Pull Requests → New PR</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-[#1A2036] rounded-lg hover:bg-[#1A2036]/70 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-[#06B6D4]" />
                <div className="flex-1">
                  <div className="text-gray-200 mb-1">Add description and screenshots</div>
                  <div className="text-sm text-gray-400">Include before/after images from Figma</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-[#1A2036] rounded-lg hover:bg-[#1A2036]/70 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-[#06B6D4]" />
                <div className="flex-1">
                  <div className="text-gray-200 mb-1">Request review from team</div>
                  <div className="text-sm text-gray-400">Tag reviewers and wait for approval</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-[#1A2036] rounded-lg hover:bg-[#1A2036]/70 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-[#06B6D4]" />
                <div className="flex-1">
                  <div className="text-gray-200 mb-1">Address review comments</div>
                  <div className="text-sm text-gray-400">Make requested changes and push updates</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-[#1A2036] rounded-lg hover:bg-[#1A2036]/70 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-[#06B6D4]" />
                <div className="flex-1">
                  <div className="text-gray-200 mb-1">Merge PR</div>
                  <div className="text-sm text-gray-400">Once approved, merge into main branch</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-[#1A2036] rounded-lg hover:bg-[#1A2036]/70 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-[#06B6D4]" />
                <div className="flex-1">
                  <div className="text-gray-200 mb-1">Delete feature branch</div>
                  <code className="text-sm text-gray-400">git branch -d feature/figma-integration</code>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-br from-[#06B6D4]/10 to-[#0891B2]/10 border border-[#06B6D4]/30 rounded-xl p-6">
          <h3 className="text-lg text-gray-200 mb-3 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-[#06B6D4]" />
            Pro Tips
          </h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>• Use Figma's "Dev Mode" to inspect spacing, colors, and typography more easily</li>
            <li>• Export components as SVG when possible for better scaling and smaller file sizes</li>
            <li>• Keep design tokens in sync using automated tools like Style Dictionary</li>
            <li>• Use conventional commit messages: feat, fix, docs, style, refactor</li>
            <li>• Link Figma files in your PR description for reviewer reference</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
