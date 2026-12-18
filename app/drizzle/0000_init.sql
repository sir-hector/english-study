CREATE TABLE `attempts` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`exercise_id` text NOT NULL,
	`correct` integer NOT NULL,
	`given` text DEFAULT '' NOT NULL,
	`answered_at` integer NOT NULL,
	`mode` text,
	FOREIGN KEY (`exercise_id`) REFERENCES `exercises`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `attempts_exercise_idx` ON `attempts` (`exercise_id`);--> statement-breakpoint
CREATE INDEX `attempts_time_idx` ON `attempts` (`answered_at`);--> statement-breakpoint
CREATE TABLE `categories` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`blurb` text DEFAULT '' NOT NULL,
	`position` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `corrections` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`lesson_id` integer NOT NULL,
	`topic_id` text,
	`wrong` text,
	`right` text,
	`note` text DEFAULT '' NOT NULL,
	`kind` text DEFAULT 'correction' NOT NULL,
	`external_id` text,
	FOREIGN KEY (`lesson_id`) REFERENCES `lessons`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`topic_id`) REFERENCES `topics`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `corrections_external_id_unique` ON `corrections` (`external_id`);--> statement-breakpoint
CREATE INDEX `corrections_topic_idx` ON `corrections` (`topic_id`);--> statement-breakpoint
CREATE INDEX `corrections_lesson_idx` ON `corrections` (`lesson_id`);--> statement-breakpoint
CREATE TABLE `exercises` (
	`id` text PRIMARY KEY NOT NULL,
	`topic_id` text NOT NULL,
	`position` integer NOT NULL,
	`type` text NOT NULL,
	`q` text NOT NULL,
	`options` text,
	`answer` integer,
	`answers` text,
	`explain` text NOT NULL,
	FOREIGN KEY (`topic_id`) REFERENCES `topics`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `exercises_topic_pos_idx` ON `exercises` (`topic_id`,`position`);--> statement-breakpoint
CREATE TABLE `lessons` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`date` text NOT NULL,
	`title` text NOT NULL,
	`tutor` text,
	`notes` text DEFAULT '' NOT NULL,
	`source` text NOT NULL,
	`external_id` text,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `lessons_external_id_unique` ON `lessons` (`external_id`);--> statement-breakpoint
CREATE INDEX `lessons_date_idx` ON `lessons` (`date`);--> statement-breakpoint
CREATE TABLE `open_mistakes` (
	`exercise_id` text PRIMARY KEY NOT NULL,
	`count` integer NOT NULL,
	`streak` integer DEFAULT 0 NOT NULL,
	`last_given` text DEFAULT '' NOT NULL,
	`last_at` integer NOT NULL,
	FOREIGN KEY (`exercise_id`) REFERENCES `exercises`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`mode` text NOT NULL,
	`topic_id` text,
	`correct` integer NOT NULL,
	`total` integer NOT NULL,
	`finished_at` integer NOT NULL,
	FOREIGN KEY (`topic_id`) REFERENCES `topics`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE TABLE `topic_progress` (
	`topic_id` text PRIMARY KEY NOT NULL,
	`box` integer DEFAULT 0 NOT NULL,
	`best` real DEFAULT 0 NOT NULL,
	`last` real DEFAULT 0 NOT NULL,
	`due` integer DEFAULT 0 NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL,
	`last_date` integer,
	FOREIGN KEY (`topic_id`) REFERENCES `topics`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `topics` (
	`id` text PRIMARY KEY NOT NULL,
	`category_id` text NOT NULL,
	`title` text NOT NULL,
	`level` text NOT NULL,
	`summary` text NOT NULL,
	`polish_trap` text NOT NULL,
	`l1` integer DEFAULT false NOT NULL,
	`position` integer NOT NULL,
	`rules` text NOT NULL,
	`mistakes` text NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `topics_category_idx` ON `topics` (`category_id`);--> statement-breakpoint
CREATE TABLE `vocabulary` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`english` text NOT NULL,
	`polish` text DEFAULT '' NOT NULL,
	`example` text DEFAULT '' NOT NULL,
	`grammar` text DEFAULT '' NOT NULL,
	`topic` text DEFAULT '' NOT NULL,
	`date_added` text NOT NULL,
	`lesson_id` integer,
	FOREIGN KEY (`lesson_id`) REFERENCES `lessons`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `vocabulary_word_date_idx` ON `vocabulary` (`english`,`date_added`);--> statement-breakpoint
CREATE INDEX `vocabulary_lesson_idx` ON `vocabulary` (`lesson_id`);