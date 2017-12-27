-- phpMyAdmin SQL Dump
-- version 4.4.15.7
-- http://www.phpmyadmin.net
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2017. Dec 26. 17:16
-- Kiszolgáló verziója: 5.6.31
-- PHP verzió: 5.6.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `szakdolgozat2018_v3`
--

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `categories`
--

CREATE TABLE IF NOT EXISTS `categories` (
  `id` int(11) NOT NULL,
  `uid` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `slug` varchar(255) NOT NULL
) ENGINE=InnoDB AUTO_INCREMENT=62 DEFAULT CHARSET=utf8;

--
-- A tábla adatainak kiíratása `categories`
--

INSERT INTO `categories` (`id`, `uid`, `name`, `slug`) VALUES
(51, 36, 'Első 1', 'elso-1'),
(52, 36, 'Második', 'elso-2'),
(53, 36, '23teszt j 123', 'teszt-j-123'),
(54, 36, 'harmadik', 'harmadik'),
(55, 36, 'negyedik', 'negyedik'),
(56, 36, 'hatodik', 'hatodik'),
(57, 36, 'hetedik', 'hetedik'),
(58, 36, 'nyolcadik', 'nyolcadik'),
(59, 36, 'kilenc', 'kilenc'),
(60, 36, 'tiz', 'tiz'),
(61, 36, 'tieznegy', 'tieznegy');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `passwords`
--

CREATE TABLE IF NOT EXISTS `passwords` (
  `id` int(11) NOT NULL,
  `cid` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `fields` text NOT NULL,
  `value` text NOT NULL,
  `comment` text NOT NULL
) ENGINE=InnoDB AUTO_INCREMENT=54 DEFAULT CHARSET=utf8;

--
-- A tábla adatainak kiíratása `passwords`
--

INSERT INTO `passwords` (`id`, `cid`, `title`, `fields`, `value`, `comment`) VALUES
(45, 51, 'asd', 'ZweBiOxLHJnyerKQMwqbfoLHxLk4LbSAIFZXukeNXD0=', '5uoSZ40ec4/Yq+fzHDFHbnYSvec0hUL0zeXk0sWEVcq+W1xIi6CYll8qw7xQelGILXjVXb9L2nbMXLzdIcxGwJ2wGQ3Qesm6ghOOBI9tthk=', 'asd'),
(46, 51, 'asdasd', 'X5Fz6g4I9Y7Jb78tPLcJ5ljecb7+qt3Ha/hZ+++BBP2/jX7SD2HvneFPgfgd92nMsZyzp4i1C2osdEzyXz7drw==', 'x1o93wEMdYXiWp66Xc/BBnBKQLtg/5ZMUsryedNLCLtox/m8LF9kRIrnmVt+EkjhP1gaMmHzfFcsE3sc+PrhEtkBWY0sutttxi3GGO019PLTpX8kxO1H4mdK17tnAiSAllKECnx6bRtzdZDSe3vr6jqYF8XWaLDcZRlXaRodMNb7mOxDed0+esm7jVJl3qxE5yD98ZOBf2qSczSorSgpfQ==', 'sduőocp&aacute;dml&eacute;'),
(47, 51, 'asd', 'LlovL9frgya1mDOpSCUgtnUIPoGu496mXVz7/yXxa2mLwzao1+k/SL9Jf6vl53GS', '6o6TMwnLesyfXuy5zCdGvi4dTKmk9H0g8GOWFO5lPbmeBvQLLwlqllj89rWjdHPjk4qtpvCKe29luQdvSQHQI2GVDrsWGPSN7ARfBVqJqR4=', 'ads'),
(48, 52, 'első 2 gruop', 'Dxd9VxspZQ2QAx6vab99y7F5ZtGdr8e+6qHm1vt6kmMIf8sgDtggthJYF6HZlY1uUEMJ8jhO2YTDknO6Sm24Cw==', 'VDXfh3+M69yerOnCXInra3iEI30rDLELWxsP73nbH1KvtgaFntUmZ1UB8UHYEQf6QW+9eYgEIYOAqU5fhJHvD2eYH8xsDAcr9mqjTsFk/3qb4rc72RsFXe3yUw+UO1/ilbGjX9RLYb0bF3JD3w0fwg==', 'első'),
(49, 52, 'első 2 gruoop', 'jWqNsPBZbM60pls3Ijt58cZ2/YiQeVuO1heRKttKRTJwz3pzmLLokvr0J+dRo2X73Dc83gFmd509TGo463VPsQ==', 'nPAeqZzBu0PqL/hPl1iY67gSmshZDnZD0UiiS7AT1cvocbcP16o6hKmWHwz1um5BDiRWX/1PM/XaoPCN07OGYkeAWf9W/TvlUoMvC33ZGbcacJCKbWffZ4N2UtXTChf3', 'első'),
(50, 53, 'asd123', '5hsxAq9bfeqSMHZ3r2Ai2yA8gVV0SLk9xtQJhiwtzkyyq6ha8waIqRmGBrkLpiAW', '1hA3+fcqxmFvzZkvjpBXpYFZr9NHu+WcvJJUpavaRWWs++VSln5U7lVLiowidk9NTrZFc4pL/QfhyIw7d6XX0scJeYrG76u+piEh2tsXaicKP/noCr0vtIVAg0h7WvLBfQSIUR8/P3kR4JO4rrXZf/n00FBieJjfc7E6ltJA/GWcOiR/ZANU6upUW0QWzxKn', 'asd123'),
(51, 53, 'asd123', 'eiDPut4La1fUjXA7+Xfpe054VJaTP/VpVcxZWZgbWHs=', 'U2R11ziSKwKVYUGU9AvICyI+nPdsLxin72FSSOWnLwuiniAaEGAdX4n97ktfeFThQCmnp9UNPdmiwUh6NVMOOw==', 'asdd'),
(53, 53, '', 'sU9YKoSc51Hz0aYyjh7pIO3UMZKHUge/3loSWF/Pmv4=', 'hGTCY6VorB1xL/efgxjWxcE3hjW01Gh6oEHNCf/5WvZAG5PDR5yV7Eh4j1HSZ2FX', '');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `users`
--

CREATE TABLE IF NOT EXISTS `users` (
  `id` int(11) NOT NULL,
  `username` varchar(12) NOT NULL,
  `password` varchar(255) NOT NULL,
  `firstname` varchar(100) NOT NULL,
  `lastname` varchar(100) NOT NULL,
  `email` varchar(200) NOT NULL,
  `rank` int(2) NOT NULL,
  `reg_date` datetime NOT NULL
) ENGINE=InnoDB AUTO_INCREMENT=37 DEFAULT CHARSET=utf8;

--
-- A tábla adatainak kiíratása `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `firstname`, `lastname`, `email`, `rank`, `reg_date`) VALUES
(36, 'nagybalint', 'b826509cfe1a96a4e56aa7fd76e8d73f5e6df30c710e272d304feadbb0d9e8c7e8dc85cbae9dae439ac961ff18c6a556de16e0540e159c0c0c63ecb4aa8c9818', 'B&aacute;lint', 'Nagy', 'nagy.balint.tr@gmail.com', 1, '2017-10-07 13:59:47');

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `passwords`
--
ALTER TABLE `passwords`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT,AUTO_INCREMENT=62;
--
-- AUTO_INCREMENT a táblához `passwords`
--
ALTER TABLE `passwords`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT,AUTO_INCREMENT=54;
--
-- AUTO_INCREMENT a táblához `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT,AUTO_INCREMENT=37;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
