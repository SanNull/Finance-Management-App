import { useDatabaseOperations } from "@/database/useDatabaseOperations";
import { IJournalEntry } from "./IJournalEntry";

export function useJournalEntryOpertations() {
  const DatabaseOperations = useDatabaseOperations();

  function addEntry(entry: Omit<IJournalEntry, "key">) {
    DatabaseOperations.insertEntry(entry);
  }

  function removeEntry(entryKey: number) {
    DatabaseOperations.removeEntry(entryKey);
  }

  async function getEntryList() {
    try {
      const entries = await DatabaseOperations.gatherEntries();
      return entries;
    } catch (error) {
      throw error;
    }
  }

  return { addEntry, removeEntry, getEntryList };
}
