import React, { useState } from 'react';
import { FileText, Upload, Eye, Lock } from 'lucide-react';
import { useApp, type Document } from '../context/AppContext';
import { cn } from '../lib/utils';

export function DocumentVault({ readOnly = false }: { readOnly?: boolean }) {
    const { request, addDocument } = useApp();
    const [isUploading, setIsUploading] = useState(false);

    const handleUpload = () => {
        setIsUploading(true);
        // Simulate upload delay
        setTimeout(() => {
            const newDoc: Document = {
                id: Math.random().toString(36).substr(2, 9),
                name: 'Medical_Necessity_Form_Janumet.pdf',
                type: 'pdf',
                uploadedBy: 'doctor', // In a real app, this would be the current user
                date: new Date().toLocaleDateString(),
            };
            addDocument(newDoc);
            setIsUploading(false);
        }, 1000);
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-emerald-600" />
                    <h3 className="font-semibold text-gray-900">Secure Document Vault</h3>
                </div>
                {!readOnly && (
                    <button
                        onClick={handleUpload}
                        disabled={isUploading}
                        className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2 transition-colors"
                    >
                        <Upload className="h-3 w-3" />
                        {isUploading ? 'Uploading...' : 'Upload Document'}
                    </button>
                )}
            </div>

            <div className="p-4">
                {request.documents.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 text-sm border-2 border-dashed rounded-lg">
                        No documents uploaded yet.
                    </div>
                ) : (
                    <div className="space-y-2">
                        {request.documents.map((doc) => (
                            <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-blue-200 transition-colors group">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 bg-red-100 text-red-600 rounded flex items-center justify-center">
                                        <FileText className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                                        <p className="text-xs text-gray-500">Uploaded by {doc.uploadedBy} on {doc.date}</p>
                                    </div>
                                </div>
                                <button className="text-gray-400 hover:text-blue-600 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Eye className="h-4 w-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
