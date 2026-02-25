import React from 'react';
import AIDiagnosis from '../components/AIDiagnosis';
import { FaRobot, FaTools, FaCheckCircle } from 'react-icons/fa';

const AIAssistant = () => {
    return (
        <div className="min-h-screen bg-gray-50 pt-28 pb-12">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
                        <FaRobot className="text-blue-600" /> AI Mechanic Assistant
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Get instant preliminary diagnoses and expert advice for your vehicle symptoms.
                        Powered by advanced AI to help you understand what's happening under the hood.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 items-start">
                    {/* Instructions/Benefits Section */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <FaTools className="text-blue-500" /> How it works
                            </h3>
                            <ul className="space-y-4 text-sm text-gray-600">
                                <li className="flex gap-3">
                                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                                    <span>Describe your vehicle's unusual sounds, smells, or behaviors in detail.</span>
                                </li>
                                <li className="flex gap-3">
                                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                                    <span>Our AI analyzes the symptoms against common mechanical issues.</span>
                                </li>
                                <li className="flex gap-3">
                                    <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                                    <span>Receive a probable cause, urgency level, and recommended next steps.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-blue-600 p-6 rounded-2xl shadow-md text-white">
                            <h3 className="font-bold mb-2">Need a real mechanic?</h3>
                            <p className="text-blue-100 text-sm mb-4">
                                Once you have a diagnosis, find a top-rated garage near you to fix the issue properly.
                            </p>
                            <a
                                href="/garages"
                                className="inline-block bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-50 transition"
                            >
                                Find Garages
                            </a>
                        </div>
                    </div>

                    {/* Tool Section */}
                    <div className="md:col-span-2">
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-50">
                            <div className="bg-blue-600 py-4 px-8 text-white">
                                <span className="text-sm font-medium uppercase tracking-wider opacity-80">AI-Powered Diagnosis</span>
                            </div>
                            <div className="p-2">
                                <AIDiagnosis />
                            </div>
                        </div>
                        <p className="mt-4 text-center text-xs text-gray-400 italic">
                            * AI diagnoses are for informational purposes only. Always consult a certified professional for safety-critical repairs.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIAssistant;
