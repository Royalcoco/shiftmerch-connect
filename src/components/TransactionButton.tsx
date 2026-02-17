
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, CreditCard, CheckCircle2, Lock } from 'lucide-react';
import { processTransaction } from '@/lib/api';

interface TransactionButtonProps {
  productId: string;
  amount: number;
}

export function TransactionButton({ productId, amount }: TransactionButtonProps) {
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const { toast } = useToast();

  const handleTransaction = async () => {
    setLoading(true);
    try {
      const result = await processTransaction({ productId, amount });
      if (result.success) {
        setComplete(true);
        toast({
          title: "Transaction Hand-off Complete",
          description: `Asset successfully transferred to External ADSL/Modulo Facto. ID: ${result.transactionId}`,
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Interface Fault",
        description: "Could not establish secure handshake with external transaction module.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (complete) {
    return (
      <Button disabled className="w-full h-14 text-lg font-black uppercase tracking-widest bg-green-600 hover:bg-green-600 text-white gap-3 rounded-[1.25rem] shadow-lg shadow-green-100">
        <CheckCircle2 className="h-6 w-6" />
        Transaction Done
      </Button>
    );
  }

  return (
    <Button 
      onClick={handleTransaction} 
      className="w-full h-14 text-lg font-black uppercase tracking-widest gap-3 rounded-[1.25rem] shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
      disabled={loading}
    >
      {loading ? (
        <Loader2 className="h-6 w-6 animate-spin" />
      ) : (
        <Lock className="h-5 w-5" />
      )}
      {loading ? "Establishing Handshake..." : `Initialize Purchase ($${amount.toFixed(2)})`}
    </Button>
  );
}
