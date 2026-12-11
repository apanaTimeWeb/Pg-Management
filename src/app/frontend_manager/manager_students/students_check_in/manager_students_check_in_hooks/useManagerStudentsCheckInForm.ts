'use client';
import { useState, useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { managerCheckinApi } from '../manager_students_check_in_api/ManagerStudentsCheckInApi';
import { managerEnquiriesApi } from '@/app/frontend_manager/manager_lib/manager_api/managerEnquiries';
import { validateCheckinStep } from '../manager_students_check_in_utils/ManagerStudentsCheckInValidation';
import type { ManagerCheckinFormData, ManagerCheckinEnquiry } from '../manager_students_check_in_types/ManagerStudentsCheckInTypes';
import type { CheckinData } from '../manager_students_check_in_types/ManagerStudentsCheckInDataTypes';
export function useManagerStudentsCheckInForm(enquiryId: string, initialEnquiryData: ManagerCheckinEnquiry | null, selectedPropertyId: string | null, userId: string | undefined) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const submitted = useRef(false);
  const inFlight = useRef(false);
  const router = useRouter();
  const [formData, setFormData] = useState<ManagerCheckinFormData>({
    enquiryId,
    personal: { name: '', email: '', phone: '', gender: 'Male', college: '', dob: '' },
    documents: { files: [], aadharNumber: '', panNumber: '' },
    parent: { name: '', phone: '', email: '' },
    room: { bedId: '', roomId: '' },
    compatibility: { sleepSchedule: 'normal', studyHabits: 'quiet' },
    deposit: { type: 'normal', rentAmount: '', loanPartner: '', stayDuration: '3' },
    agreement: { accepted: false },
    credentials: { password: 'Student@123' }
  });
  useEffect(() => {
    setFormData(prev => ({...prev, enquiryId, room:{bedId:'',roomId:''}}));
  }, [selectedPropertyId, enquiryId]);
  useEffect(() => {
    if (initialEnquiryData && initialEnquiryData.id === enquiryId && initialEnquiryData.propertyId === selectedPropertyId) {
      setFormData(prev => ({...prev, personal:{...prev.personal,name:initialEnquiryData.name,phone:initialEnquiryData.phone,email:initialEnquiryData.email || ''},deposit:{...prev.deposit,rentAmount:initialEnquiryData.budget ? initialEnquiryData.budget.toString() : ''}}));
    }
  }, [initialEnquiryData, enquiryId, selectedPropertyId]);
  const handleNext = () => {
    if (inFlight.current || submitted.current || step >= 9) return;
    const nextErrors = validateCheckinStep(step, formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setStep(s => Math.min(s + 1, 9));
  };
  const handlePrev = () => { if (!inFlight.current && !submitted.current) {setErrors({});setStep(s => Math.max(s - 1, 1));} };
  const handleCommit = async () => {
    if (step !== 9 || inFlight.current || submitted.current) return;
    if (!userId || !selectedPropertyId) {setErrors({form:'Select a property and sign in before check-in.'});return;}
    for (const target of [1,3,4,6,7,8]) {
      const fieldErrors = validateCheckinStep(target, formData);
      if (Object.keys(fieldErrors).length) {setErrors(fieldErrors);setStep(target);return;}
    }
    const bed = managerCheckinApi.getVacantBeds(selectedPropertyId).find(b => b.id === formData.room.bedId && b.roomId === formData.room.roomId);
    if (!bed) {setErrors({bedId:'Selected bed is no longer available.'});setStep(4);return;}
    if (enquiryId) {const enquiry = managerEnquiriesApi.getById(enquiryId);if (!enquiry || enquiry.isDeleted || enquiry.propertyId !== selectedPropertyId || enquiry.status === 'converted') {setErrors({form:'Enquiry is no longer available for this property.'});return;}}
    const data: CheckinData = {...formData, enquiryId, room:{bedId:bed.id,roomId:bed.roomId},deposit:{...formData.deposit,stayDuration:Number(formData.deposit.stayDuration)},managerId:userId,propertyId:selectedPropertyId};
    inFlight.current = true;
    setIsSubmitting(true);
    setErrors({});
    try {
      const result = managerCheckinApi.commitCheckin(data);
      if (!result.success) throw new Error('Check-in failed');
      submitted.current = true;
      toast.success('Check-in completed successfully');
      setStep(10);
    } catch {
      // Legacy local writes are non-atomic; do not allow automatic retry after an uncertain outcome.
      submitted.current = true;
      setErrors({form:'Check-in could not be confirmed. Review existing records before restarting.'});
    } finally {inFlight.current=false;setIsSubmitting(false);}
  };
  return {step,setStep,formData,setFormData,errors,setErrors,isSubmitting,handleNext,handlePrev,handleCommit,router};
}
