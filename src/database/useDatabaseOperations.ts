import { IJournalEntry } from "@/journalEntry/IJournalEntry";
import * as SQLite from "expo-sqlite";

export function useDatabaseOperations() {
  const db = SQLite.useSQLiteContext();
  async function insertEntry(entry: Omit<IJournalEntry, "key">) {
    const statement = await db.prepareAsync(
      "INSERT INTO journalEntries (date, description, value, tags, account, isIncome) VALUES ($date, $description, $value, $tags, $account, $isIncome)",
    );

    try {
      const result = await statement.executeAsync({
        $date: entry.date,
        $description: entry.description,
        $value: Number(entry.value),
        $tags: entry.tags.toString(),
        $account: entry.account,
        $isIncome: Number(entry.isIncome),
      });
    } catch (error) {
      throw error;
    } finally {
      await statement.finalizeAsync();
    }
  }

  async function removeEntry(entryKey: number) {
    const statement = await db.prepareAsync(
      "DELETE FROM journalEntries WHERE key=$key",
    );
    try {
      const result = await statement.executeAsync({
        $key: entryKey,
      });
      console.log(result);
    } catch (error) {
      throw error;
    } finally {
      await statement.finalizeAsync();
    }
  }

  async function gatherEntries() {
    const query = "SELECT * FROM journalEntries ORDER BY date DESC";
    try {
      const response = await db.getAllAsync<IJournalEntry>(query);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async function gatherTags() {
    await db.execAsync("SELECT tags FROM journalEntries");
  }

  async function deleteEntryDatabase() {
    await db.execAsync(`
    DROP TABLE IF EXISTS journalEntries
    `);
  }

  return {
    insertEntry,
    removeEntry,
    gatherEntries,
    gatherTags,
    deleteEntryDatabase,
  };
}
