import React, { useState } from 'react';
// 1. Import the Google Gen AI SDK
import { GoogleGenAI } from '@google/generative-ai';

export default SkillGapAnalyzer(){
  const [role, setRole] = useState('');
  const [currentSkills, setCurrentSkills] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!role || !currentSkills) return alert('Please fill out both fields!');
    
    setLoading(true);
    setAnalysisResult(null); // Clear previous results
    
    try {
      // 2. Initialize the API client
      // REPLACE YOUR_API_KEY_HERE with your actual key from AI Studio
      const ai = new GoogleGenAI("your Api Key");
      
      // 3. Construct a bulletproof prompt that demands JSON
      const prompt = `
        You are an expert technical career counselor. Analyze the skill gap between the user's current skills and their desired job role.
        
        Desired Job Role: ${role}
        Current Skills: ${currentSkills}
        
        Provide your analysis strictly in the following JSON format. Do not include any markdown formatting wrappers (like \`\`\`json) or extra text. Return ONLY the raw valid JSON.
        
        {
          "missingSkills": ["skill1", "skill2", "skill3"],
          "roadmap": [
            {"phase": "Phase 1: Title", "focus": "Description of what to focus on first"},
            {"phase": "Phase 2: Title", "focus": "Next step description"}
          ],
          "resources": [
            {"name": "Resource Name (e.g. documentation link or platform)", "link": "https://example.com"}
          ]
        }
      `;

      // 4. Call the Gemini 1.5 Flash model (great for speed and text tasks)
      const response = await ai.models.generateContent({
        model: 'gemini-1.5-flash',
        contents: prompt,
      });

      const textResponse = response.text;
      
      // 5. Parse the clean JSON response from Gemini
      const parsedData = JSON.parse(textResponse.trim());
      setAnalysisResult(parsedData);

    } catch (error) {
      console.error("Gemini Error:", error);
      alert("Something went wrong while communicating with Gemini. Make sure your API key is correct!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Skill Gap Analyzer ⭐
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Bridge the gap between your current skills and your dream job.
          </p>
        </div>

        {/* Input Card Form */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Target Job Role
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g., Frontend Developer, Fullstack Engineer"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Your Current Skills
              </label>
              <textarea
                rows="4"
                value={currentSkills}
                onChange={(e) => setCurrentSkills(e.target.value)}
                placeholder="e.g., HTML, CSS, Basic JavaScript"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-sm transition disabled:opacity-50"
            >
              {loading ? 'Analyzing Gaps with Gemini...' : 'Generate Learning Roadmap'}
            </button>
          </form>
        </div>

        {/* Results Area */}
        {analysisResult && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800">Your Personalized Gap Analysis</h2>
            
            {/* Missing Skills */}
            <div className="bg-orange-50 border border-orange-100 p-5 rounded-xl">
              <h3 className="font-semibold text-orange-800 mb-3">⚠️ Missing Skills Identified</h3>
              <div className="flex flex-wrap gap-2">
                {analysisResult.missingSkills?.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-white border border-orange-200 text-orange-700 rounded-lg text-sm font-medium shadow-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Roadmap */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
              <h3 className="font-bold text-gray-800 text-lg border-b pb-2">🗺️ Step-by-Step Learning Path</h3>
              <div className="relative border-l-2 border-blue-200 ml-3 space-y-6">
                {analysisResult.roadmap?.map((step, index) => (
                  <div key={index} className="relative pl-6">
                    <div className="absolute -left-[9px] top-1.5 bg-blue-600 h-4 w-4 rounded-full border-4 border-white" />
                    <h4 className="font-bold text-gray-900">{step.phase}</h4>
                    <p className="text-gray-600 text-sm mt-1">{step.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-bold text-gray-800 text-lg">📚 Recommended Resources</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {analysisResult.resources?.map((res, index) => (
                  <a
                    key={index}
                    href={res.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 border border-gray-100 rounded-xl bg-gray-50 hover:bg-blue-50 hover:border-blue-200 transition group flex flex-col justify-between"
                  >
                    <span className="font-semibold text-gray-800 group-hover:text-blue-700">{res.name}</span>
                    <span className="text-xs text-blue-500 mt-2 inline-flex items-center">
                      Visit Resource →
                    </span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}