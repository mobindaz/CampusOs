import { useState } from 'react';
import { marketplaceApi } from '../../../api/endpoints/marketplace.api';
import { MarketplaceItemsQueryParams } from '../../../types/marketplace.types';

export const useExportMarketplace = () => {
  const [isExporting, setIsExporting] = useState(false);

  const exportData = async (params: MarketplaceItemsQueryParams, format: 'excel' | 'pdf') => {
    setIsExporting(true);
    try {
      const blob = await marketplaceApi.exportMarketplace(params, format);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Marketplace_Export.${format === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export data', error);
    } finally {
      setIsExporting(false);
    }
  };

  return { exportData, isExporting };
};
