import React, { useState } from 'react';
import { getAIDiagnosis } from '../services/aiApi';
import { FaRobot, FaExclamationTriangle, FaSearch, FaTimes, FaEraser } from 'react-icons/fa';

const AIDiagnosis = () => {
    const [symptoms, setSymptoms] = useState('');
    const [diagnosis, setDiagnosis] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleDiagnose = async () => {
        if (!symptoms) return;
        setLoading(true);
        setError('');
        try {
            const data = await getAIDiagnosis(symptoms);
            setDiagnosis(data.diagnosis);
            setIsModalOpen(true);
        } catch (err) {
            setError('Failed to get diagnosis. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setSymptoms('');
        setError('');
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-blue-100 max-w-2xl mx-auto my-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-blue-600 p-3 rounded-lg text-white">
                        <FaRobot size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">AI Mechanic Assistant</h2>
                        <p className="text-gray-500 text-sm">Tell me what's wrong with your vehicle</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <textarea
                        className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        rows="4"
                        placeholder="Example: My car makes a loud clicking noise when I take a sharp turn..."
                        value={symptoms}
                        onChange={(e) => setSymptoms(e.target.value)}
                    />

                    <div className="flex gap-3">
                        <button
                            onClick={handleDiagnose}
                            disabled={loading || !symptoms}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {loading ? (
                                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                            ) : (
                                <>
                                    <FaSearch size={18} />
                                    Diagnose Now
                                </>
                            )}
                        </button>

                        <button
                            onClick={handleClear}
                            disabled={loading || !symptoms}
                            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            title="Clear input"
                        >
                            <FaEraser size={18} />
                            Clear
                        </button>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 text-red-500 bg-red-50 p-3 rounded-lg text-sm">
                            <FaExclamationTriangle />
                            {error}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Overlay */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                        onClick={closeModal}
                    ></div>

                    {/* Modal Content */}
                    <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200">
                        {/* Header */}
                        <div className="bg-blue-600 p-6 text-white flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <FaRobot size={24} />
                                <h3 className="text-xl font-bold">AI Diagnosis Result</h3>
                            </div>
                            <button
                                onClick={closeModal}
                                className="p-2 hover:bg-white/20 rounded-full transition-colors"
                            >
                                <FaTimes size={20} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-8 overflow-y-auto">
                            <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                                <div className="text-gray-800 whitespace-pre-wrap leading-relaxed text-lg">
                                    {diagnosis}
                                </div>
                            </div>

                            <div className="mt-8 flex justify-end">
                                <button
                                    onClick={closeModal}
                                    className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
                                >
                                    Close Diagnosis
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIDiagnosis;
