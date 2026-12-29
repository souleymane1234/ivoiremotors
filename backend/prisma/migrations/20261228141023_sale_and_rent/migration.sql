-- AlterTable
ALTER TABLE `contact_requests` ADD COLUMN `service` ENUM('vente', 'location') NULL;

-- AlterTable
ALTER TABLE `vehicles` ADD COLUMN `for_rent` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `for_sale` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `rent_status` ENUM('available', 'rented') NOT NULL DEFAULT 'available',
    ADD COLUMN `rental_daily_price` INTEGER NULL;

-- CreateIndex
CREATE INDEX `vehicles_for_sale_idx` ON `vehicles`(`for_sale`);

-- CreateIndex
CREATE INDEX `vehicles_for_rent_idx` ON `vehicles`(`for_rent`);
