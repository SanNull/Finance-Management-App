import { useState } from "react";
import { Dimensions, Modal, StyleSheet, TextInput } from "react-native";

export function TagModal({
  formVisible,
  onConfirm,
  tags,
}: {
  formVisible: boolean;
  onConfirm: any;
  tags: string[];
}) {
  const [tag, setTag] = useState<string>("");

  const getTag = (_data: unknown, index: number): string => tags[index];

  return (
    <Modal visible={formVisible}>
      {/* <VirtualizedList
        style={styles.entryList}
        renderItem={({ item }: { item: string }) => (
          <Button
            title={item}
            onPress={(e) => setEntryTags([...entryTags, item])}
          ></Button>
        )}
        keyExtractor={(tag) => String(tags.findIndex((t) => tag == t))}
        getItemCount={() => tags.length}
        getItem={getTag}
      ></VirtualizedList> */}
      <TextInput
        onChangeText={setTag}
        onSubmitEditing={() => onConfirm(tag)}
        value={tag}
        placeholder="alimentação"
      ></TextInput>
    </Modal>
  );
}
const styles = StyleSheet.create({
  container: {
    height: Dimensions.get("window").height,
  },
  button: {
    left: "25%",
    right: "50%",
    width: "50%",
    margin: 3,
  },
  entry: {
    height: Dimensions.get("window").height / 2,
  },
  entryList: {
    width: "100%",
    //paddingHorizontal: "25%",
    borderRadius: 5,
    paddingVertical: "25%",
  },
});
