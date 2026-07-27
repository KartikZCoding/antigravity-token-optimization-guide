import React, { useState } from 'react';
import { useLiquidityTransfers } from '../api/liquidityTransfers';
import { TransferList } from '../components/LiquidityTransfer/TransferList';
import { TransferForm } from '../components/LiquidityTransfer/TransferForm';

const LiquidityTransferPage: React.FC = () => {
  const userId = "00000000-0000-0000-0000-000000000001";
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: transfers, isLoading, isError } = useLiquidityTransfers(userId);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Liquidity Transfers</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm"
        >
          New Transfer
        </button>
      </div>

      <TransferList 
        transfers={transfers || []} 
        isLoading={isLoading} 
        isError={isError} 
      />

      <TransferForm 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        userId={userId} 
      />
    </div>
  );
};

export default LiquidityTransferPage;
