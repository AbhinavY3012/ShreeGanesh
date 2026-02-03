import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Purchase } from '@/types';
import { Phone, MapPin, Calendar, IndianRupee, Scale, Leaf, Printer, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { generatePurchaseReceiptPDF } from '@/utils/pdfGenerator';


interface PurchaseReceiptModalProps {
    isOpen: boolean;
    onClose: () => void;
    purchases: Purchase[];
    farmerName: string;
    farmerMobile: string;
    farmerAddress: string;
}

export const PurchaseReceiptModal = ({
    isOpen,
    onClose,
    purchases,
    farmerName,
    farmerMobile,
    farmerAddress
}: PurchaseReceiptModalProps) => {
    const totalPurchaseAmount = purchases.reduce((sum, p) => sum + p.totalAmount, 0);
    const totalAdvance = purchases.reduce((sum, p) => sum + p.advanceAmount, 0);
    const totalPending = purchases.reduce((sum, p) => sum + p.pendingAmount, 0);
    const totalWeight = purchases.reduce((sum, p) =>
        sum + p.items.reduce((itemSum, item) => itemSum + item.totalWeight, 0), 0
    );

    const handlePrint = () => {
        window.print();
    };

    const handleDownloadPDF = () => {
        generatePurchaseReceiptPDF(farmerName, farmerMobile, farmerAddress, purchases);
    };


    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto print:max-w-full">
                <DialogHeader>
                    <DialogTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                            <Leaf className="w-6 h-6 text-warning" />
                            Purchase Receipt
                        </span>
                        <div className="flex items-center gap-2 print:hidden">
                            <button
                                onClick={handleDownloadPDF}
                                className="btn-primary flex items-center gap-2"
                            >
                                <Download className="w-4 h-4" />
                                Download PDF
                            </button>
                            <button
                                onClick={handlePrint}
                                className="btn-secondary flex items-center gap-2"
                            >
                                <Printer className="w-4 h-4" />
                                Print
                            </button>
                        </div>
                    </DialogTitle>
                </DialogHeader>


                <div className="space-y-6">
                    {/* Company Branding */}
                    <div className="flex items-center justify-between pb-6 border-b-2 border-slate-100">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-emerald-100 shadow-sm shrink-0">
                                <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h1 className="text-xl font-black text-slate-800 leading-tight">SHREE GANESH FRUIT SUPPLIERS, TASGAON</h1>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Tal. Tasgaon, Dist. Sangli, Maharashtra</p>
                                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter mt-0.5">Mo. 9730793507, 8788845042</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Document Type</div>
                            <div className="text-lg font-black text-slate-800">PURCHASE RECEIPT</div>
                        </div>
                    </div>

                    {/* Farmer Section */}
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h2 className="text-xl font-bold text-slate-800 mb-2">{farmerName}</h2>
                                <div className="space-y-1 text-xs text-slate-500 font-bold">
                                    <p className="flex items-center gap-2">
                                        <Phone className="w-3.5 h-3.5" />
                                        {farmerMobile}
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {farmerAddress}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Total Visits</div>
                                <div className="text-3xl font-black text-warning">{purchases.length}</div>
                            </div>
                        </div>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-muted/30 p-4 rounded-xl">
                            <div className="text-xs text-muted-foreground uppercase font-bold mb-2">Total Weight</div>
                            <div className="text-xl font-black text-foreground">{totalWeight.toFixed(2)} kg</div>
                        </div>
                        <div className="bg-warning/10 p-4 rounded-xl border border-warning/20">
                            <div className="text-xs text-warning uppercase font-bold mb-2">Total Amount</div>
                            <div className="text-xl font-black text-foreground">₹{totalPurchaseAmount.toLocaleString()}</div>
                        </div>
                        <div className="bg-success/10 p-4 rounded-xl border border-success/20">
                            <div className="text-xs text-success uppercase font-bold mb-2">Advance Paid</div>
                            <div className="text-xl font-black text-foreground">₹{totalAdvance.toLocaleString()}</div>
                        </div>
                        <div className="bg-destructive/10 p-4 rounded-xl border border-destructive/20">
                            <div className="text-xs text-destructive uppercase font-bold mb-2">Pending</div>
                            <div className="text-xl font-black text-destructive">₹{totalPending.toLocaleString()}</div>
                        </div>
                    </div>

                    {/* Purchase Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                            <Scale className="w-5 h-5 text-warning" />
                            Purchase History
                        </h3>

                        {purchases.map((purchase, idx) => (
                            <motion.div
                                key={purchase.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="glass-card p-5 space-y-4"
                            >
                                {/* Purchase Header */}
                                <div className="flex items-center justify-between pb-3 border-b border-border/50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                                            <Calendar className="w-5 h-5 text-warning" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-foreground">
                                                {new Date(purchase.date).toLocaleDateString('en-IN', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric'
                                                })}
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                {purchase.items.length} item{purchase.items.length > 1 ? 's' : ''}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs text-muted-foreground uppercase font-bold">Payment</div>
                                        <div className="text-sm font-bold text-foreground capitalize">
                                            {purchase.paymentMethod}
                                        </div>
                                    </div>
                                </div>

                                {/* Items Table */}
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-border/50">
                                                <th className="text-left py-2 text-xs font-bold text-muted-foreground uppercase">Quality</th>
                                                <th className="text-center py-2 text-xs font-bold text-muted-foreground uppercase">Total Kg</th>
                                                <th className="text-center py-2 text-xs font-bold text-muted-foreground uppercase">Rate</th>
                                                <th className="text-right py-2 text-xs font-bold text-muted-foreground uppercase">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {purchase.items.map((item) => (
                                                <tr key={item.id} className="border-b border-border/30">
                                                    <td className="py-3 font-medium text-foreground">{item.quality}</td>
                                                    <td className="py-3 text-center font-bold">{item.totalWeight} kg</td>
                                                    <td className="py-3 text-center">₹{item.pricePerKg}/kg</td>
                                                    <td className="py-3 text-right font-bold">₹{item.totalAmount.toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Purchase Summary */}
                                <div className="bg-muted/20 p-4 rounded-xl space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Total Amount:</span>
                                        <span className="font-bold text-foreground">₹{purchase.totalAmount.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-success">Advance Paid:</span>
                                        <span className="font-bold text-success">₹{purchase.advanceAmount.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm pt-2 border-t border-border/50">
                                        <span className="text-destructive font-bold">Pending Amount:</span>
                                        <span className="font-black text-destructive text-lg">₹{purchase.pendingAmount.toLocaleString()}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="bg-gradient-to-r from-warning/5 to-transparent p-6 rounded-2xl border border-warning/10">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-xs text-muted-foreground uppercase font-bold mb-1">Grand Total</div>
                                <div className="text-3xl font-black text-foreground">₹{totalPurchaseAmount.toLocaleString()}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-xs text-muted-foreground uppercase font-bold mb-1">Balance Due</div>
                                <div className="text-3xl font-black text-destructive">₹{totalPending.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
