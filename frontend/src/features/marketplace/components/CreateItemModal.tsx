import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Plus, Trash2 } from 'lucide-react';
import { createMarketplaceItemSchema, CreateMarketplaceItemSchema } from '../schemas/marketplace.schema';
import { useCreateMarketplaceItem } from '../hooks/useCreateMarketplaceItem';
import { ItemCategory, ItemCondition, ITEM_CATEGORY_LABELS, ITEM_CONDITION_LABELS } from '../../../types/marketplace.types';
import { Modal } from '../../../components/shared/Modal';
import { Select } from '../../../components/shared/Select';

interface CreateItemModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateItemModal: React.FC<CreateItemModalProps> = ({ isOpen, onClose }) => {
  const { mutate: createItem, isPending } = useCreateMarketplaceItem();
  const [imageUrls, setImageUrls] = React.useState<string[]>(['']);

  const { register, handleSubmit, control, formState: { errors }, reset } = useForm<CreateMarketplaceItemSchema>({
    resolver: zodResolver(createMarketplaceItemSchema),
    defaultValues: {
      negotiable: false,
      imageUrls: [],
    }
  });

  const handleImageUrlChange = (index: number, value: string) => {
    const newUrls = [...imageUrls];
    newUrls[index] = value;
    setImageUrls(newUrls);
  };

  const addImageUrl = () => {
    if (imageUrls.length < 5) {
      setImageUrls([...imageUrls, '']);
    }
  };

  const removeImageUrl = (index: number) => {
    const newUrls = imageUrls.filter((_, i) => i !== index);
    setImageUrls(newUrls.length ? newUrls : ['']);
  };

  const onSubmit = (data: CreateMarketplaceItemSchema) => {
    const validUrls = imageUrls.filter(url => url.trim() !== '');
    createItem(
      { ...data, imageUrls: validUrls },
      {
        onSuccess: () => {
          reset();
          setImageUrls(['']);
          onClose();
        },
      }
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="List an Item for Sale" size="lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
          <input
            {...register('title')}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
            placeholder="e.g. Engineering Mathematics Book"
          />
          {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Category</label>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <Select
                  options={Object.entries(ITEM_CATEGORY_LABELS).map(([val, label]) => ({ value: val, label }))}
                  value={field.value?.toString() || ''}
                  onChange={(val) => field.onChange(Number(val))}
                  className="w-full bg-slate-900 border-slate-700 text-white"
                  placeholder="Select Category"
                />
              )}
            />
            {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Condition</label>
            <Controller
              name="condition"
              control={control}
              render={({ field }) => (
                <Select
                  options={Object.entries(ITEM_CONDITION_LABELS).map(([val, label]) => ({ value: val, label }))}
                  value={field.value?.toString() || ''}
                  onChange={(val) => field.onChange(Number(val))}
                  className="w-full bg-slate-900 border-slate-700 text-white"
                  placeholder="Select Condition"
                />
              )}
            />
            {errors.condition && <p className="text-red-400 text-xs mt-1">{errors.condition.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Price (₹)</label>
            <input
              type="number"
              {...register('price', { valueAsNumber: true })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
              placeholder="0"
            />
            {errors.price && <p className="text-red-400 text-xs mt-1">{errors.price.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Location / Hostel</label>
            <input
              {...register('location')}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
              placeholder="e.g. Block A, Room 201"
            />
            {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location.message}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="negotiable"
            {...register('negotiable')}
            className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-800"
          />
          <label htmlFor="negotiable" className="text-sm text-slate-300">Price is negotiable</label>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
          <textarea
            {...register('description')}
            rows={4}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 resize-none"
            placeholder="Describe the item, reason for selling, any defects, etc."
          />
          {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Image URLs (up to 5)</label>
          <div className="space-y-2">
            {imageUrls.map((url, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => handleImageUrlChange(index, e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
                  placeholder="https://example.com/image.jpg"
                />
                {imageUrls.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeImageUrl(index)}
                    className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors border border-red-500/20"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>
            ))}
          </div>
          {imageUrls.length < 5 && (
            <button
              type="button"
              onClick={addImageUrl}
              className="mt-2 flex items-center text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              <Plus size={16} className="mr-1" /> Add another image
            </button>
          )}
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-slate-700/50 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="px-6 py-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition-colors disabled:opacity-50 flex items-center"
          >
            {isPending ? 'Listing...' : 'List Item'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
