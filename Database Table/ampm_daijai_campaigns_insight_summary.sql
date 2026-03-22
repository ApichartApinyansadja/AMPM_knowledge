-- MySQL dump 10.13  Distrib 8.0.42, for macos15 (arm64)
--
-- Host: sql-wpp-wt-ampm-daijai-ase-d-flexsql02.mysql.database.azure.com    Database: ampm_daijai
-- ------------------------------------------------------
-- Server version	8.0.42-azure

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `campaigns_insight_summary`
--

DROP TABLE IF EXISTS `campaigns_insight_summary`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `campaigns_insight_summary` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `campaign_id` int NOT NULL,
  `interval` enum('weekly','monthly','all','pause') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'weekly',
  `type` varchar(250) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sub_type` varchar(250) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `total_user` int DEFAULT NULL,
  `total_send` int DEFAULT NULL,
  `total_success` int DEFAULT NULL,
  `total_fail` int DEFAULT NULL,
  `total_reply` int DEFAULT NULL,
  `total_unique_open` int DEFAULT NULL,
  `total_user_click` int DEFAULT NULL,
  `datas` json DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_interval_type_sub_type_start_date_end_date` (`interval`,`type`,`sub_type`,`start_date`,`end_date`)
) ENGINE=InnoDB AUTO_INCREMENT=2960 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-09 11:26:00
