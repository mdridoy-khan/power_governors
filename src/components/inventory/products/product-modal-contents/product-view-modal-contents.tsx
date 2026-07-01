import FieldItem from '@/components/shared/view-modal/field-item'
import ImagePreview from '@/components/shared/view-modal/image-preview'
import config from '@/config'
import { errorConfig } from '@/constants/react-toastify';
import useAuthAxios from '@/hooks/useAuthAxios';
import type { Product } from '@/types/inventory'
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

export default function ProductViewModalContents({ id }: { id: number | undefined }) {
    const [data, setData] = useState<Product | undefined>(undefined);
    const axios = useAuthAxios();

    useEffect(() => {
        if (!id) return;

        axios
            .get(`/product/${id}`)
            .then((res) => {
                const product = res.data?.data;

                setData(product);
            })
            .catch(() => {
                toast("Failed to load product", errorConfig);
            });
    }, [id, axios]);
    return (
        <div className='space-y-3'>
            <ImagePreview src={config.baseUrl + data?.image} wrapperClassName="lg:w-1/2! aspect-[2/1]" />
            <FieldItem label="Name" value={data?.name} />
            <div className="grid lg:grid-cols-4 gap-4">
                <FieldItem label="Buying Price" value={data?.buying_price} />
                <FieldItem label="Selling Price" value={data?.selling_price} />
                <FieldItem label="Bottom Level" value={data?.bottom_level} />
                <FieldItem label="Quantity" value={data?.quantity} />
            </div>
            <div className="grid lg:grid-cols-4 gap-4">
                <FieldItem label="Product No" value={data?.product_no} />
                <FieldItem label="Chassis No" value={data?.chassis_number} />
                <FieldItem label="Category" value={data?.category} />
                <FieldItem label="Manufacturer" value={data?.manufacturer} />
            </div>
            <div className="grid lg:grid-cols-3 gap-4">
                <FieldItem label="Color" value={data?.color} />
                <FieldItem label="Supplier" value={data?.supplier} />
                <FieldItem label="Measurement" value={data?.measurement} />
            </div>
            <div className="grid lg:grid-cols-2 gap-4">
                <FieldItem label="Make" value={data?.make} />
                <FieldItem label="Model" value={data?.model} />
            </div>
        </div>
    )
}
