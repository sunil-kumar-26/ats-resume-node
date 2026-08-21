-- CreateTable
CREATE TABLE `ResumeAnalysis` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `resumeName` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL,
    `analysisMode` VARCHAR(191) NOT NULL,
    `resumeUrl` VARCHAR(191) NOT NULL,
    `overallScore` INTEGER NOT NULL,
    `matchedCount` INTEGER NOT NULL,
    `matchedTotal` INTEGER NOT NULL,
    `missingCount` INTEGER NOT NULL,
    `analysisJson` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `ResumeAnalysis_userId_idx`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ResumeAnalysis` ADD CONSTRAINT `ResumeAnalysis_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
