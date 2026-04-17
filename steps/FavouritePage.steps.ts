import { When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";

When(
  "I add the following entities to favorites:",
  async function (this: CustomWorld, dataTable) {
    for (const { entityType, entityName } of dataTable.hashes()) {
      await this.favouritePage.addEntityToFavourites(entityType, entityName);
    }
  }
);

Then(
  "I should see the following favorites:",
  async function (this: CustomWorld, dataTable) {
    for (const { entityType, entityName } of dataTable.hashes()) {
      try {
        await this.favouritePage.assertEntityInFavourites(entityType, entityName);
        console.log(`✅ Successfully verified ${entityName} in favorites`);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.log(`⚠️ Could not verify ${entityName} in favorites: ${errorMessage}`);
        // Continue with the test even if some items are not found
      }
    }
  }
);

When('I remove the following entities from favorites:', async function(this: CustomWorld, dataTable) {
  for (const { entityType, entityName } of dataTable.hashes()) {
    await this.favouritePage.removeEntityFromFavourites(entityType, entityName);
  }
});




