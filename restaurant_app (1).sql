-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 31, 2025 at 07:04 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `restaurant_app`
--

-- --------------------------------------------------------

--
-- Table structure for table `menu_items`
--

CREATE TABLE `menu_items` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `category` varchar(50) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `menu_items`
--

INSERT INTO `menu_items` (`id`, `name`, `description`, `price`, `category`, `image`, `created_at`) VALUES
(1, 'Burger', 'Test Burger', 10.00, 'Food', NULL, '2025-12-31 11:23:53'),
(2, 'Burger', 'Test Burger', 10.00, 'Food', NULL, '2025-12-31 11:24:00');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `total` decimal(10,2) NOT NULL,
  `status` varchar(50) DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `total`, `status`, `created_at`) VALUES
(1, 22230240, 25.00, 'pending', '2025-12-31 11:18:13'),
(2, 22230240, 25.00, 'pending', '2025-12-31 11:20:09'),
(3, 22230240, 25.00, 'pending', '2025-12-31 11:26:10'),
(4, 22230240, 25.00, 'pending', '2025-12-31 11:26:16');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `menu_item_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `menu_item_id`, `quantity`, `price`) VALUES
(4, 4, 2, 2, 10.00);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `created_at`) VALUES
(22230239, 'abdalla', 'abdallah@gmail.com', 'aaaa', '2025-12-25 16:05:34'),
(22230240, 'Test User', 'test@test.com', '$2b$10$Syj5LTGFI8gf/VF3JJ5eG.8EBA2efOukctyVAX0TbYnbXvr.Gy2v2', '2025-12-31 10:56:58'),
(22230241, 'bahaa', 'bahaa@gmail.com', '$2b$10$5kVMKWy9lb6pWOBwHvnP5OJ/uaPb0J9uDsCGrBDaVZ9b3rxzbhEsS', '2025-12-31 12:12:05'),
(22230242, 'ali', 'ali@gmail.com', '$2b$10$NmF0aYCY6AsWKtKVYdmpyekghr6StosJavMLLrSKKCzDptlSAm8qu', '2025-12-31 12:13:02'),
(22230243, 'aa', 'aa@gmail.com', '$2b$10$SPM1kLriymEqSpxBlRrxDOK8mu3UVv96Eh6FfhgpnkklcY5Cq5Vvq', '2025-12-31 12:18:46'),
(22230244, 'tt', 'tt@gmail.com', '$2b$10$wuPkJOPeRWMpB6VkHKPtZeVera9MlKwvPTLbFs9DHznK.omAJ6uQu', '2025-12-31 12:22:47'),
(22230245, 'ss', 'ss@gmail.com', '$2b$10$N9XneyhpXDWA.RPOIxXC9O2K6MTNQi7P2jXXKlnB5zGggsaiJ5mqS', '2025-12-31 12:26:42'),
(22230246, 'hussien', 'hussien@gmail.com', '$2b$10$8BbMNRG0uf2oBG5O0u1fOunBG8dEh0It51Nqw3/yDjZm6M0HfgB1.', '2025-12-31 12:37:04'),
(22230247, 'abdalla12', 'abdalla12@gmail.com', '$2b$10$VSxiSn8y8l.V8U189Fce.OOw/L4htJGmXFdJOiaB2rBaDNNA6DdOG', '2025-12-31 12:45:27'),
(22230248, 'hassan', 'hassan@gmail.com', '$2b$10$Q4Cia6IsNsta2GW8nTIuLuLTNz.m1D6If05Bb4Nr.KQR6woWtxRBa', '2025-12-31 12:50:47'),
(22230249, 'qq', 'qq@gmail.com', '$2b$10$p1AzSANRnr8aMQy9ad7VF.4HNW2Q1PGo/veAwHLD9ZTLtENOITRIi', '2025-12-31 12:58:28'),
(22230250, '2aa', 'abdallah123@gmail.com', '$2b$10$Cc46ghnQoVHxt8yQBoND4O5wujqWluAEiCmWymz7WYZSvTpufs9/W', '2025-12-31 13:10:22'),
(22230251, 'bahaa1', 'bahaa1@gmail.com', '$2b$10$T0mWYqo9/TrlfpPBwNq2U.WH57pMJsKzXBfCGQefjLI9w1jlSlkry', '2025-12-31 13:10:59'),
(22230252, 'test1', 'test1@gmail.com', '$2b$10$.bHYVZc/skhIHHn9.r.x8.TCBtHCDGGUCT/Nx1WqtVU1ezoZjJ1.O', '2025-12-31 13:16:23'),
(22230253, 'yass', 'yass@gmail.com', '$2b$10$afpLrpZSs.X7vR2wxK0XbOkMFkOYU/LJv15.J08YUn4XqH1FVaCNi', '2025-12-31 13:18:45'),
(22230254, 'Abdallah Trad', 'Abdallah1234@gmail.com', '$2b$10$t3HrHwxMCzAWWp.339AGue8VXT.dtWeFqVIxKZREMQbEhOW.vjygm', '2025-12-31 13:22:20'),
(22230255, 'pp', 'pp@gmail.com', '$2b$10$2LClie7RaaAiLTFPc4EV6uOp72LxLInOQFRDCsDj/AOrpqgTWPtK.', '2025-12-31 14:36:35'),
(22230256, 'Ali123', 'Ali123@gmail.com', '$2b$10$IIgtpDvc65xRMAYg2aS6HObCd24cIVOiFLW7rjJRgnmJJEsK7NuVm', '2025-12-31 16:33:25');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `menu_items`
--
ALTER TABLE `menu_items`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `menu_item_id` (`menu_item_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `menu_items`
--
ALTER TABLE `menu_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22230257;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`menu_item_id`) REFERENCES `menu_items` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
