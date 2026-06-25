import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import Button from './Button';

const ALLOWED_FIELDS = [
    { id: 'shopName', label: 'Shop Name' },{ id: 'ownerName', label: 'Owner Name' },
    { id: 'CustomerType', label: 'Customer Type' },{ id: 'orderMode', label: 'Order Mode' },
    { id: 'mobileNo1', label: 'Mobile No 1' },{ id: 'mobileNo2', label: 'Mobile No 2' },
    { id: 'landlineNo', label: 'Landline No' },{ id: 'emailId', label: 'Email ID' },
    { id: 'businessEmail', label: 'Business Email' },{ id: 'address', label: 'Address' },
    { id: 'IsGSTRegistered', label: 'GST Registration Status' },{ id: 'GSTNumber', label: 'GST Number' },
    { id: 'gstType', label: 'GST Type' },{ id: 'GSTCertificateImg', label: 'GST Certificate Image' },
    { id: 'PANCard', label: 'PAN Card Number' },{ id: 'AadharCard', label: 'Aadhar Card Number' },
    { id: 'PANCardImg', label: 'PAN Card Image' },{ id: 'AadharCardImg', label: 'Aadhar Card Image' },
    { id: 'zone', label: 'Region/Zone' },{ id: 'specificLab', label: 'Specific Lab' },
    { id: 'plant', label: 'Plant' },{ id: 'fittingCenter', label: 'Fitting Center' },
    { id: 'creditDays', label: 'Credit Days' },{ id: 'creditLimit', label: 'Credit Limit' },
    { id: 'courierName', label: 'Courier Name' },{ id: 'courierTime', label: 'Courier Time' },
    { id: 'brandCategories', label: 'Brand Categories' },{ id: 'salesPerson', label: 'Sales Person' },
];

const CorrectionRequestModal = ({ isOpen, onClose, onSubmit, customerName, loading, initialFields = [], showTargetRole = false }) => {
    const [remark, setRemark] = useState('');
    const [targetRole, setTargetRole] = useState('Sales');

    React.useEffect(() => {
        if (isOpen) setRemark('');
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = () => {
        if (!remark.trim()) { alert('Please provide a remark'); return; }
        onSubmit({ fieldsToCorrect: initialFields, remark, targetRole });
    };

    const getFieldLabel = (fieldId) => {
        const field = ALLOWED_FIELDS.find(f => f.id === fieldId);
        if (field) return field.label;
        let label = fieldId.replace(/RefId$/, '').replace(/([A-Z])/g, ' $1').trim().replace(/^./, s => s.toUpperCase());
        if (fieldId.includes('.') || fieldId.includes('[')) {
            const parts = fieldId.split(/[.[\]]+/).filter(Boolean);
            if (parts[0] === 'address' && !isNaN(parts[1]) && parts[2])
                label = `Address ${parseInt(parts[1]) + 1} - ${parts[2].replace(/([A-Z])/g, ' $1').trim().replace(/^./, s => s.toUpperCase())}`;
            else if (parts[0] === 'brandCategories' && !isNaN(parts[1]) && parts[2])
                label = `Brand ${parseInt(parts[1]) + 1} - ${parts[2].replace(/([A-Z])/g, ' $1').trim().replace(/^./, s => s.toUpperCase())}`;
        }
        return label;
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm" style={{ background: 'oklch(0 0 0 / 65%)' }}>
            <div className="glass-strong rounded-3xl shadow-elegant w-full max-w-2xl flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="p-7 pb-4 flex items-center justify-between border-b" style={{ borderColor: 'var(--border)' }}>
                    <div>
                        <h2 className="text-xl font-display font-bold uppercase tracking-tight" style={{ color: 'var(--foreground)' }}>Send for Correction</h2>
                        <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>Reviewing: <span style={{ color: 'var(--primary-glow)', fontWeight: 600 }}>{customerName}</span></p>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full transition-colors hover:bg-white/5">
                        <Icon icon="mdi:close" className="text-2xl" style={{ color: 'var(--muted-foreground)' }} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-7 flex-1 overflow-y-auto custom-scrollbar space-y-6">
                    {/* Fields marked */}
                    <div className="p-4 rounded-2xl" style={{ background: 'color-mix(in oklab, var(--primary) 10%, transparent)', border: '1px solid color-mix(in oklab, var(--primary-glow) 20%, transparent)' }}>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: 'var(--primary-glow)' }}>Fields Marked for Correction</h3>
                        <div className="flex flex-wrap gap-2">
                            {initialFields.map((fieldId) => (
                                <span key={fieldId} className="px-3 py-1 rounded-lg text-xs font-semibold"
                                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 15%, transparent)', color: 'var(--primary-glow)', border: '1px solid color-mix(in oklab, var(--primary-glow) 30%, transparent)' }}>
                                    {getFieldLabel(fieldId)}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Remark */}
                    <div className="space-y-2">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--muted-foreground)' }}>Detailed Remark</h3>
                        <textarea
                            value={remark}
                            onChange={(e) => setRemark(e.target.value)}
                            placeholder="Explain what needs to be corrected and why..."
                            className="w-full h-32 p-4 rounded-2xl text-sm resize-none outline-none transition-all"
                            style={{
                                background: 'oklch(1 0 0 / 5%)',
                                border: '1px solid var(--border)',
                                color: 'var(--foreground)',
                            }}
                            onFocus={e => { e.target.style.borderColor = 'oklch(0.68 0.13 205)'; e.target.style.boxShadow = '0 0 0 3px oklch(0.68 0.13 205 / 15%)'; }}
                            onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="p-7 pt-4 flex gap-3 border-t" style={{ borderColor: 'var(--border)' }}>
                    <Button variant="outlined" onClick={onClose} disabled={loading}>Cancel</Button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || !remark.trim()}
                        className="flex-1 py-3 px-6 font-semibold rounded-xl text-white transition-all flex items-center justify-center gap-2 shadow-glow disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
                        style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)', color: 'var(--primary-foreground)' }}
                    >
                        {loading && <Icon icon="mdi:loading" className="animate-spin text-xl" />}
                        Send Request
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CorrectionRequestModal;
