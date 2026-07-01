
const order = {
    id: "ORD-8829-XQ22",
    date: "Feb 16, 2024",
    status: "In Transit",
    estimatedDelivery: "Feb 18, 2024",
    trackingNumber: "1Z999AA10123456784",
    customer: {
        name: "Jane Doe",
        email: "jane.doe@example.com",
        phone: "+1 (555) 123-4567"
    },
    shippingAddress: {
        street: "123 Modern Ave",
        city: "San Francisco",
        state: "CA",
        zip: "94103",
        country: "USA"
    },
    items: [
        {
            id: 1,
            name: "Premium Wireless Headphones",
            price: 299.99,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop",
            sku: "WH-1000-GRY"
        },
        {
            id: 2,
            name: "Minimalist Leather Watch",
            price: 150.00,
            quantity: 2,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop",
            sku: "LW-M-TAN"
        }
    ],
    summary: {
        subtotal: 599.99,
        shipping: 15.00,
        tax: 48.00,
        total: 662.99
    }
};

export default function ViewOrderModalContents() {
    return (
        <div className="space-y-8 bg-slate-50/30">

            {/* Grid: Details & Items */}
            <div className="grid grid-cols-1 gap-6">

                {/* Left Column: Items */}
                <div className="space-y-6">
                    <div className="bg-white rounded-sm border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-bold text-slate-900">Order Items</h3>
                            <span className="px-2.5 py-0.5 bg-primary rounded-full text-xs font-semibold text-white">
                                {order.items.length} Products
                            </span>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {order.items.map((item) => (
                                <div key={item.id} className="p-4 flex items-center gap-4 hover:bg-slate-50/50 transition-colors">
                                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-grow min-w-0">
                                        <h4 className="text-sm font-bold text-slate-900 truncate">{item.name}</h4>
                                        <p className="text-xs text-slate-500 mt-0.5">SKU: {item.sku}</p>
                                        <p className="text-xs font-medium text-primary mt-2">Quantity: {item.quantity}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-sm font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                                        <p className="text-[10px] text-slate-400">${item.price.toFixed(2)} ea</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Addresses */}
                    <div className="bg-white p-5 rounded-sm border border-slate-200 shadow-sm">
                        <div className=" text-slate-600">
                            <p className="font-bold text-lg text-slate-900 mb-1">{order.customer.name}</p>
                            <p className='mb-1'>{order.customer.email}</p>
                            <p>{order.customer.phone}</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Totals & Actions */}
                <div className="space-y-6">
                    {/* Totals */}
                    <div className="bg-white p-6 rounded-sm border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-4">Summary</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Subtotal</span>
                                <span className="text-slate-900 font-semibold">${order.summary.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Shipping</span>
                                <span className="text-slate-900 font-semibold">${order.summary.shipping.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Tax</span>
                                <span className="text-slate-900 font-semibold">${order.summary.tax.toFixed(2)}</span>
                            </div>
                            <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                                <span className="text-base font-bold text-slate-900">Total</span>
                                <span className="text-2xl font-black text-primary">${order.summary.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
