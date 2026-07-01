import { Button } from '@/components/ui/button';
import SelectInput from '@/components/ui/select-input';

export default function CreateMarketModelContents({ handleClose }: { handleClose: any }) {
    return (
        <div className="space-y-3">
            <SelectInput
                label="Category"
                required
                options={[
                    { value: 'speed_governor_provider', label: 'SPEED_GOVERNOR_PROVIDER' },
                    { value: 'auto_care_providers', label: 'AUTO_CARE_PROVIDERS' },
                    { value: 'motor_insurance', label: 'MOTOR_INSURANCE' },
                    { value: 'road_assistance', label: 'ROAD_ASSISTANCE' },
                ]}
            />
            <SelectInput
                label="Select Service"
                required
                options={[
                    { value: 'rims_and_tyres', label: 'Rims and tyres' },
                    { value: 'sound', label: 'Sound' },
                    { value: 'not_sure', label: 'Not Sure?' },
                    { value: 'minor_scratches_and_dents', label: 'Minor Scratches and Dents' },
                    { value: 'major_scratches_and_dents', label: 'Major Scratches and Dents' },
                    { value: 'bumper_repairs', label: 'Bumper repairs' },
                    {
                        value: 'full_body_painting_respraying',
                        label: 'Full Body painting/Respraying',
                    },
                    { value: 'accident_repairs', label: 'Accident Repairs' },
                ]}
            />

            <div className="flex justify-end gap-3 pt-3">
                <Button variant="outline" className="rounded" onClick={handleClose}>
                    Cancel
                </Button>
                <Button onClick={handleClose} className="bg-primary hover:bg-primary rounded">
                    Save
                </Button>
            </div>
        </div>
    );
}
