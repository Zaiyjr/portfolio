CREATE TABLE `timeline_entries` (
	`id` text PRIMARY KEY NOT NULL,
	`period` text NOT NULL,
	`tag` text NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`images` text DEFAULT '[]' NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `timeline_entries_sort_order_idx` ON `timeline_entries` (`sort_order`);