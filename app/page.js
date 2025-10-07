"use client";

import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('Profile');
  const [collapseOpen, setCollapseOpen] = useState({ faq1: false, faq2: false });

  const toggleCollapse = (faq) => {
    setCollapseOpen(prev => ({ ...prev, [faq]: !prev[faq] }));
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Tabs and Collapse Demo</h1>
        <div className="flex border-b">
          {['Profile', 'Settings', 'Help'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 ${activeTab === tab ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-500'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="mt-4">
          {activeTab === 'Profile' && (
            <div>
              <h2 className="text-xl font-semibold">Profile</h2>
              <p>Profile information here.</p>
            </div>
          )}
          {activeTab === 'Settings' && (
            <div>
              <h2 className="text-xl font-semibold">Settings</h2>
              <p>Settings options here.</p>
            </div>
          )}
          {activeTab === 'Help' && (
            <div>
              <h2 className="text-xl font-semibold">Help</h2>
              <div className="mt-4">
                <div className="border rounded">
                  <button
                    onClick={() => toggleCollapse('faq1')}
                    className="w-full text-left px-4 py-2 bg-gray-100 hover:bg-gray-200"
                  >
                    FAQ 1
                  </button>
                  {collapseOpen.faq1 && (
                    <div className="px-4 py-2 border-t">
                      <p>This is the answer to FAQ 1.</p>
                    </div>
                  )}
                </div>
                <div className="border rounded mt-2">
                  <button
                    onClick={() => toggleCollapse('faq2')}
                    className="w-full text-left px-4 py-2 bg-gray-100 hover:bg-gray-200"
                  >
                    FAQ 2
                  </button>
                  {collapseOpen.faq2 && (
                    <div className="px-4 py-2 border-t">
                      <p>This is the answer to FAQ 2.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
