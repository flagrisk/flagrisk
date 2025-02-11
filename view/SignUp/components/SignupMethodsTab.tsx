import { EyeIcon, MailIcon, UserIcon } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs';
import { Text } from '~/components/ui/text';
import { cn } from '~/lib/utils';
import { LoginMethod, LoginMethods } from '~/types/types';

const StyledTabTrigger = ({
  value,

  children,
  active,
}: {
  value: LoginMethod;
  children: React.ReactNode;
  active: boolean;
}) => (
  <TabsTrigger
    value={value}
    className={cn(
      'flex-1 pb-2 text-center',
      active ? 'border-b-2 border-solid border-primary' : ''
    )}>
    <Text className={active ? 'text-primary' : 'text-mutedCustom'}>{children}</Text>
  </TabsTrigger>
);

export const SignupMethodsTab = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<LoginMethod>(LoginMethods.email);

  return (
    <Tabs
      onValueChange={(value) => setActiveTab(value as LoginMethod)}
      value={activeTab}
      className="mt-6 w-full">
      <TabsList className="flex w-max flex-row">
        <StyledTabTrigger value="email" active={activeTab === 'email'}>
          Email
        </StyledTabTrigger>
        <StyledTabTrigger active={activeTab === 'phone'} value="phone">
          Phone
        </StyledTabTrigger>
      </TabsList>
      <TabsContent value="email" className="w-full">
        <View className="mt-6 flex w-full flex-col gap-4">
          <View className="flex w-full flex-row items-center gap-3 rounded-md border-[#1E1DFDF] bg-[#17191F] text-placeholder">
            <Input textContentType="name" placeholder="Name" className="w-full" />
            <UserIcon className="text-gray-400" />
          </View>
          <View className="flex w-full flex-row items-center gap-3 rounded-md border-[#1E1DFDF] bg-[#17191F] text-placeholder">
            <Input textContentType="emailAddress" placeholder="Email Address" className="w-full" />
            <MailIcon className="text-gray-400" />
          </View>
          <View className="flex w-full flex-row items-center gap-3 rounded-md border-[#1E1DFDF] bg-[#17191F] text-placeholder">
            <Input
              textContentType={showPassword ? 'name' : 'password'}
              placeholder="Password"
              className="w-full"
            />
            <EyeIcon
              className=" right-3 top-3 cursor-pointer text-gray-400"
              onPress={() => setShowPassword(!showPassword)}
            />
          </View>
        </View>
      </TabsContent>
      <TabsContent value="phone">
        <View className="mt-6 flex flex-col gap-4">
          {/* Add phone-specific View fields here */}
        </View>
      </TabsContent>
    </Tabs>
  );
};
