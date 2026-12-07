import {describe,expect,it} from 'vitest';
import {render,screen} from '@testing-library/react';
import {SuperadminProfileIdentityProvider} from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';
import {SuperadminProfileAccountMain} from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountMain';
describe('profile presentation host contract',()=>{
  it('injects identity and updates form defaults without login storage',()=>{
    const view=render(<SuperadminProfileIdentityProvider identity={null}><SuperadminProfileAccountMain/></SuperadminProfileIdentityProvider>);
    expect(screen.getByLabelText('Email Address')).toHaveProperty('value','');
    view.rerender(<SuperadminProfileIdentityProvider identity={{name:'Demo admin',email:'demo@example.test'}}><SuperadminProfileAccountMain/></SuperadminProfileIdentityProvider>);
    expect(screen.getByLabelText('Full Name')).toHaveProperty('value','Demo admin');
    expect(screen.getByLabelText('Email Address')).toHaveProperty('value','demo@example.test');
    expect(screen.getByRole('button',{name:'Save Changes'})).toHaveProperty('disabled',true);
  });
});
