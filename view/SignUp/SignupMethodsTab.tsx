import { EyeIcon, MailIcon, UserIcon } from 'lucide-react';
import { useState } from 'react';

import { Input } from '~/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs';
import { cn } from '~/lib/utils';
type Tab = 'email' | 'phone';

const StyledTabTrigger = ({
  value,
  className,
  children,
  active,
}: {
  value: Tab;
  className?: string;
  children: React.ReactNode;
  active: boolean;
}) => (
  <TabsTrigger
    value={value}
    className={cn(
      'flex-1 pb-2 text-center font-semibold',
      active ? 'border-b-2 border-yellow-500 text-primary' : 'text-muted',
      className
    )}>
    {children}
  </TabsTrigger>
);

export const SignupMethodsTab = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('email');

  return (
    <Tabs
      onValueChange={(value) => setActiveTab(value as Tab)}
      value={activeTab}
      className="mt-6 w-full max-w-sm">
      <TabsList className="flex w-max flex-row">
        <StyledTabTrigger value="email" active={activeTab === 'email'}>
          Email
        </StyledTabTrigger>
        <StyledTabTrigger active={activeTab === 'phone'} value="phone">
          Phone
        </StyledTabTrigger>
      </TabsList>
      <TabsContent value="email">
        <form className="mt-6 flex flex-col gap-4">
          <div className="relative">
            <UserIcon className="absolute left-3 top-3 text-gray-400" />
            <Input
              textContentType="name"
              placeholder="Name"
              className="border-none bg-gray-800 pl-10"
            />
          </div>
          <div className="relative">
            <MailIcon className="absolute left-3 top-3 text-gray-400" />
            <Input
              textContentType="emailAddress"
              placeholder="Email Address"
              className="border-none bg-gray-800 pl-10"
            />
          </div>
          <div className="relative">
            <Input
              textContentType={showPassword ? 'name' : 'password'}
              placeholder="Password"
              className="border-none bg-gray-800 pl-10"
            />
            <EyeIcon
              className="absolute right-3 top-3 cursor-pointer text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>
        </form>
      </TabsContent>
      <TabsContent value="phone">
        <form className="mt-6 flex flex-col gap-4">
          {/* Add phone-specific form fields here */}
        </form>
      </TabsContent>
    </Tabs>
  );
};
