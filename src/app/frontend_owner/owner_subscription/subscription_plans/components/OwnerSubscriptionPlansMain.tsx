// @ts-nocheck
'use client';

// RESPONSIBILITY: Renders the OwnerSubscriptionPlansMain component. Receives data via props/hooks.

import { teamApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';
import { propertiesApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerProperties';
import { ownersApi } from '@/app/frontend_owner/owner_lib/owner_api/owners';
import { studentsApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerStudents';
import { plansApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerPlans';
import { useState, useEffect } from 'react';

import { authApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerAuth';

import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';

import { toast } from 'sonner';
import { Crown, CheckCircle2, Building, Users, Bed, CreditCard, ShieldCheck, Loader2, X, AlertCircle } from 'lucide-react';

import { OwnerSubscriptionPaymentModal } from '@/app/frontend_owner/owner_subscription/subscription_plans/components/OwnerSubscriptionPlansPaymentModal';
import { OwnerSubscriptionPlansOverview } from '@/app/frontend_owner/owner_subscription/subscription_plans/components/OwnerSubscriptionPlansOverview';
import { OwnerSubscriptionPlansCatalogue } from '@/app/frontend_owner/owner_subscription/subscription_plans/components/OwnerSubscriptionPlansCatalogue';

export function OwnerSubscriptionPlansMain() {
  const user = typeof window !== 'undefined' ? getSession() : null;
  

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [allPlans, setAllPlans] = useState<any[]>([]);
  
  // Payment Modal State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [processingPayment, setProcessingPayment] = useState(false);
  
  // Form State
  const [paymentForm, setPaymentForm] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const loadSubscriptionData = () => {
    if (!user) return;
    setLoading(true);
    
    // Fetch owner and plan data
// @ts-expect-error
    const ownerRecord = ownersApi.listOwners().find((o: unknown) => o.userId === user.id);
    const plans = plansApi.listPlans() || [];
    
    const activePlan = ownerRecord?.planId && ownerRecord.planId !== 'none' && ownerRecord.planId !== 'None' 

      ? plans.find((p: any) => p.id === ownerRecord.planId || `plan_${p.id}` === ownerRecord.planId || p.id === `plan_${ownerRecord.planId}`)
      : null;

    // Actual usage logic:
    const propsCount = propertiesApi.listByOwner(user.id).length;
    const staffCount = teamApi.listByOwner(user.id).length;
    const studentsCount = studentsApi.listByOwner(user.id).length; 

    setAllPlans(plans);
    setData({
      ownerRecord,
      plan: activePlan,
      usage: {
        properties: propsCount,
        staff: staffCount,
        students: studentsCount
      }
    });
    setLoading(false);
  };

  useEffect(() => {
    loadSubscriptionData();
  }, [user?.id]);

  const handleOpenPaymentModal = (plan: unknown) => {
    setSelectedPlan(plan);
    setPaymentModalOpen(true);
  };

  const handlePaymentSuccess = (planId: string) => {
    try {
      ownersApi.upgradePlan(data.ownerRecord.id, planId);
      toast.success('Payment successful! Your plan has been upgraded.');
      setPaymentModalOpen(false);
      loadSubscriptionData();
    } catch (err: any) {
      toast.error(err.message || 'Payment processing failed.');
    }
  };

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full motion-safe:animate-spin"></div>
      </div>
    );
  }

  const { plan, usage } = data;

  return (
    <div className="pb-20 space-y-10 animate-in fade-in motion-safe:duration-300">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-bold text-primary">Subscription & Billing</h1>
          <p className="text-[12px] font-medium text-secondary mt-1">Manage your plan, quotas, and billing</p>
        </div>
      </div>

      {/* Active Plan & Usage */}
      <OwnerSubscriptionPlansOverview plan={plan} usage={usage} />

      <hr className="border-border" />

      {/* Pricing / Upgrade Plans Section */}
      <OwnerSubscriptionPlansCatalogue plan={plan} allPlans={allPlans} handleOpenPaymentModal={handleOpenPaymentModal} />

      {/* Payment Modal */}
      {paymentModalOpen && selectedPlan && (
        <OwnerSubscriptionPaymentModal
          selectedPlan={selectedPlan}
          onClose={() => setPaymentModalOpen(false)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

    </div>
  );
}
