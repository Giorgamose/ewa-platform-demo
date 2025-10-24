import { useState } from 'react';
import { Video, RotateCcw } from 'lucide-react';
import { resetDemoData } from '../../utils/mockData';
import { Button } from './Button';
import { Modal } from './Modal';

export function DemoModeBadge() {
  const [showResetModal, setShowResetModal] = useState(false);

  const handleReset = () => {
    resetDemoData();
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2">
        <div className="bg-gradient-to-r from-accent-600 to-primary-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium">
          <Video className="w-4 h-4" />
          DEMO MODE
        </div>
        <button
          onClick={() => setShowResetModal(true)}
          className="bg-white text-gray-700 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium hover:bg-gray-50 transition-colors"
          title="Reset demo data"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Demo
        </button>
      </div>

      <Modal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="Reset Demo Data"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            This will clear all demo data and reload the application. Are you sure you want to
            continue?
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowResetModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleReset}>
              Reset Demo
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
