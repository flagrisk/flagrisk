import { View, Text, ScrollView } from 'react-native';

export default function PrivacyPolicyScreen() {
  return (
    <View className="flex-1 bg-[#0E0D10]">
      {/* Navigation Bar */}

      {/* Content */}
      <ScrollView className="flex-1 px-8">
        <View className="space-y-8 py-8">
          {/* Clause 1 */}
          <View>
            <Text className="mb-2 text-lg font-semibold text-white">Clause 1</Text>
            <Text className="leading-6 text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget
              purus in. Consectetur eget id morbi amet amet, in. Ipsum viverra pretium tellus neque.
              Ullamcorper suspendisse aenean leo pharetra in sit semper et. Amet quam placerat sem.
            </Text>
          </View>

          {/* Clause 2 */}
          <View>
            <Text className="mb-2 text-lg font-semibold text-white">Clause 2</Text>
            <Text className="leading-6 text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget
              purus in. Consectetur eget id morbi amet amet, in. Ipsum viverra pretium tellus neque.
              Ullamcorper suspendisse aenean leo pharetra in sit semper et. Amet quam placerat sem.
            </Text>
          </View>

          {/* Clause 3 */}
          <View>
            <Text className="mb-2 text-lg font-semibold text-white">Clause 3</Text>
            <Text className="leading-6 text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget
              purus in. Consectetur eget id morbi amet amet, in. Ipsum viverra pretium tellus neque.
              Ullamcorper suspendisse aenean leo pharetra in sit semper et. Amet quam placerat sem.
            </Text>
          </View>

          {/* Clause 4 */}
          <View>
            <Text className="mb-2 text-lg font-semibold text-white">Clause 4</Text>
            <Text className="leading-6 text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget
              purus in. Consectetur eget id morbi amet amet, in. Ipsum viverra pretium tellus neque.
              Ullamcorper suspendisse aenean leo pharetra in sit semper et. Amet quam placerat sem.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
