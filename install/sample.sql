-- phpMyAdmin SQL Dump
-- version 4.4.15.7
-- http://www.phpmyadmin.net
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2018. Már 15. 10:04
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
) ENGINE=InnoDB AUTO_INCREMENT=82 DEFAULT CHARSET=utf8;

--
-- A tábla adatainak kiíratása `categories`
--

INSERT INTO `categories` (`id`, `uid`, `name`, `slug`) VALUES
(62, 37, 'Első kategória', 'elso-kategoria'),
(63, 36, 'hajduboszormenyafestokvarosa.hu', 'hajduboszormenyafestokvarosa-hu'),
(64, 36, 'kertrans.hu', 'kertrans-hu'),
(65, 36, 'hbvte.hu', 'hbvte-hu'),
(66, 36, 'civilekalakohelyert.hu', 'civilekalakohelyert-hu'),
(67, 36, 'gorzsas-haz.hu', 'gorzsas-haz-hu'),
(68, 36, 'angyaliberni.hu', 'angyaliberni-hu'),
(69, 36, 'zoldkor.net', 'zoldkor-net'),
(70, 36, 'birdwatching.hu', 'birdwatching-hu'),
(72, 36, 'bodrogtura.eu', 'bodrogtura-eu'),
(73, 36, 'bodrogtura.hu', 'bodrogtura-hu'),
(74, 36, 'feketegolyak.hu', 'feketegolyak-hu'),
(75, 36, 'hajdusagiturak.hu', 'hajdusagiturak-hu'),
(79, 36, 'postaroza.hu', 'postaroza-hu'),
(80, 36, 'kohasteel.hu', 'www-kohasteel-hu'),
(81, 36, 'huro-nature.eu', 'huro-nature-eu');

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
) ENGINE=InnoDB AUTO_INCREMENT=114 DEFAULT CHARSET=utf8;

--
-- A tábla adatainak kiíratása `passwords`
--

INSERT INTO `passwords` (`id`, `cid`, `title`, `fields`, `value`, `comment`) VALUES
(55, 62, 'Elso hozz&aacute;f&eacute;r&eacute;s', 'da+h1fIVMUcfv2Dj5IsMDrU2oFFaFKAJhUQKU3S1mby9AgnLj2GORKjAAcjsPR8O', 'XivkT7lY6VPYmqs4bbL8W6qxUDKUvB1Kp5BbJLZPwzU/tIlt0xtV2/bbj5keenMkqekKcMyGkIR9gqT5q/d306yap6TkBRqhK1sgDwP5sNz1NCoIPZXEJU+22Y4h3tfd', 'Teszt komment'),
(56, 63, 'ftp', '2YRppR9VX4zZoPDQzhVaKBKo/gREeVvH6CmVpKp6JProo3u0LkBRyQXHe7a0valp', '26was90Vh/lkl5YiWO0EOUJBg2WMG2Ja9bTAl5H+pE2fQT+rsX/0KN6vVDXWQXv4NqpS9sywq9YEC/WsGHfae9LBDo37L0tdnBCjJHFhkYvyuHfvnCJVNh4rgqZGuoIG0Ys7/b5f13c3+fo/ZmlVA56RFTUP616rMjo/FlUl4TUxyZot0GHBXmn+WjkvSUxrVhhbfRMUdjcAG8Au1JOvnw==', ''),
(57, 63, 'mysql', '5wcQGU16033gpuHcKBBt4TPdOpXKMems5V5bKW5pHtC6k1epQJs4Zkd5sU/lOxyEC0Yb53z2At2B38AyqS7LuA==', 'XdS6eyBw0I2H60XKhU4GTKDVglsmAMqGk8efnakvtbO7d9n/faXxDx4R6AchOkSiJI//dYY1jonD+X3R2UrW0VVnMmwtjj8mC+vl8z1v54Z+hu6KhzTBnkVKE82zGiLOXOzqZCywDq2VuZeoeYza3MKv8Jn9Tnk+AuwCTfwzcPswO7/SS3yQirbVxoxBwT3TyuMnH13988uoNQ0XvjwCDw==', ''),
(58, 63, 'Joomla admin', 'EtbEgml0EsEhCaBnkOuGLU7sClM+3QeZnfXy/ZAyj9zcP200dOJKDWjjqlv+ykBVIckZvWt5saG+OvtZr2cYoQ==', 'IyuF9fa/MNALnQZaxhE4tcPbwcQ2iFzM3SX7bBa8FkeqQhCONeyOKMjP02IPMr4kfkZW2lEgVksq8Uv+pAfZaYAIl9xHyAAl3bH4VAQaGT+Ee8siwD38o5avGqcqmWzDET9uDmmFQ2NMo2oqtA5Rd5rjbpGI9EFhJNKfgGXh3VOP8bq4t6bm8CYEqDDCBA3v', ''),
(59, 64, 'ftp', 'xCcKxqeNJTLhiFyBtkKpekbFANthRaC83QNcbBlYFHdT63Jg1WhDfM9AqpHGuO1c', 'HzkNo/Y21SP9Sc1Qp7Tl6gdREKobHMaZ1seu4rYRbPRMj2/nSbbvTwGAZy4fAfVGjoct0XATp6r9O1p2mTg9zyF6ZpQiUU5dRZloA98OZGWfDanAhrS2F/20yAlOKlB74hqf7a8Kvitsr3qf6ja7XTztTtVQVHLNwcTgZvTPOPlkpZMt8ayWjifST7W2QHrzHPDfQp4+352S4Wowmd/hGw==', ''),
(60, 64, 'mysql', 'WifAgzrbopIk0wKEAOV0wt0LVJUW/4lM7K8Gm/niYugnIWxtEIqYkPkYXEeMjX6Bxo/ij+QKuo9QGRU/KtyEYA==', 'XWjKmat3rs/n0Gv0ppWt0CZrfo6g90qkt6UoQYIBveOgXEteXcVdf43ERhVklexjdl1UebDnUXvjOJn7Bs6D2s3jkSXuqzFGbnmWb7ZpCCd9AHvu4yd3rdgwH7lNytdYbPHQZ8VDI+q645FEYorsVj372kb2VBilytpl1ZUGNvb7OKGYuP533CUE+dKIki6cgXuZc+dn3HeZNCgzokfk++4aO/ZZk3+/Jz5wInoLoZM=', ''),
(61, 65, 'ftp', 'YT6nEubV6Pm4K8MPX9lpAROCjMEgqlAnUbTu7PhzQaRaH8qaFvIPkFEHwJTyLYhz', 'WuG9WZTr4vO9NbvMakFZilVGKgb0sNXelEHVIgY37V8dgGYBVT/8YLWChoNyLq7ynkqkc4M9H4Ozdgwo9m7gYzJni2Okd9PEZPqjqhM3kUDWhAjNJC/0Qo0Cnxz9NoEqxrlB4xxjb2z2GoifjXGvgi6x9Sfktaaat6K0xtQ2QQzDwc7YILdy9/Knxf+3sZ2RBa+wAg3vZRjd0ZBahvB0/w==', ''),
(62, 65, 'mysql', '/l14sQyG3oBfbBKEvhsyqCahd00x0eGs3nnpQAgoS46M957+hbiqv3f5p7iXRzxc', 'kL+k5wxSVISvUUA/WGODpJteCoaJdrJcj1kW3am5kNbplZ9WFYjdv9Fe3MaPhzbangWtpVC/dWbkQMMAwOPs4gqQxVrGSLTWmsrSLUlSlvWmnhCfYtXKLoigY+XQuNmc9/XsGNYM965a9zjRO6tEKEQ3N2b+mUhrUqsbddBNUmc=', ''),
(63, 66, 'ftp', 'Q2jaoysTXY8CW5/3ZTJ7XIwNfKBoIZe8drtvhD3g1SClgo3OZbBD+1vnXpzPssC0', '5io6iaToSbFODIXUfbsGcjXXgDkfx2jcJuB47GYMmeSWPa7yMR9HXDYxR9+T3m052eha4mnjcM7V0VCF9tZn+JaH5/VqxhQIDaV+NcEQ+nNzsFHeTSBFX2HpMJ717pqXpkeD8zL9IsPkHFzCiGHLTEBlSBsjm6tB2SCOQMqrGbEDs84F1TmSNBL9VjTfNlzODOzjcIfpsng/C/QEzf75cg==', ''),
(64, 66, 'mysql', 'Q9kfVvYd4nwtValz+23T5a0+ZwtjrdEmK8noR4YMc9u/8Q45qE6xFeWLPVMtkqZVESaHDO0onb/rUsACaGwCbQ==', '+WWEE28GoAXWjLGcUbQTcRr0/t+RKfDU9pFeNyukbKr6vvEsGdoXL6i5u2QFsWmW47Hf7Bpej8UegKZCYkommQ/XkZuBnqWji2AoTVpWrjKl5jcO2QvKzB3z9q3Uv+LWHH18x3r+UJZ7BM97FylcOCpabkwBoIlkGqaQSrxgLwat9t1MDvIeMJMx0e06cYr6ACbH2f3e3Yede1bgR5Ijs24mdPlyMOWut6YySYVfHnw=', ''),
(65, 67, 'ftp', 'rJEuFQb5JUMtjuLyCiNh5HGWIPJJ6v5+T3Qz/BMQ0woOk9TWk11f1Xj7yjliptBk', 'nX0kuCSZ66AayJcUf515/GLPHRZSOSmhA6Ih0UT5I4L2wbPdJgx5LiP+eA+vnX+OuvS+9ocbxOvQ9Or8WJq5u+s8/Gsn9NoisU+MCilCPlzGQyau40rpnDlSKbVfPP5qzKGCbaLwAmXDZGON1dTnnr1crZf8YqBy5gjP2C4ATQTMUL2mraJI3gSnnQbcsNjcIKcA7LSUZzdYV6pvEJTOQQ==', ''),
(66, 67, 'mysql', 'dCMviYLVUEaBrB/ea1JM3y9Yb0Tst/jObP9DCrSQWpKRs4ur+4dgCKP2jsl0hR2IDXoJTmkz1C7sBZLeUrrtWA==', 'jaQSrAM3lF1clS9RpOLv9xie48lxXYdeamVNjZ4AJYnsexxONhIW9ih/jlIc30UX/8cHCDB5pmTFmopmaUgcp+q6PNLHlfgRb2yHOo8HVs931t4Q2OY6V4prVdzVT21AE5wufRulV95k5cKOVyEuv/9/J44AI/3/Gpq0tA2990wZuGcJVHkbIBENJtAXKGP/gy3RvWlutGqIlEKGzVMlZohrb5zrTTz5KOGlDD+gDwg=', ''),
(67, 68, 'ftp', 'w91g/LPcdr9ufZS2D/0Jx6RdIoak2XXd3FckxO3IPYzXi8aapxNTh13JTm7yVBP7', 'vc699GtGuVPNJIeLYSnZSU3s6K/NNxtpNUMu3B0+de6WWJeEbCfV/fSFUVUwsQGC+YBKQjEm0HCM5c19W7hQ0WbGkPJUrIKEF6qY8/eN2dhbXb6XPRMjLjTT28XCoqBMpPL2rtE8aUKdSuYcHZypDAvW6j7DAxN8j9+BZ6sFfK9c6aY1r3VVdBhBcxcJWYmZ', 'forpsi.hu'),
(68, 68, 'mysql', 'gr6NeqkWltIg8EdkxuP1EXix1mvI1HUKWmB+Hew+2KYjae1ZeRLWiZzoYrZAP1tCnjlveVYuHTTf/r5WetH+Ng==', 'sDRgn7NYzJObUaNoK29P4keHzITJyvB3lEtJwKMAOpHhVYk5Q2wU3BBhW1pr7l0WWz/FhnunlwLKCD2squru1JuIn14BhUziMCBo/WIG77Zh9G+3Sm9oV31VW5o+7IGGVzEm+dPwkO3pkQJ9sPmN1j/xhbGDeE3HaTenF1ROTILql+LUUQaUpSiypfhn//OqySktX7lIzjaZ8av1v9C+EN/uhPfDCB8xWsvLDjfPx7w=', ''),
(69, 69, 'ftp', 'MpI21cefn0qQay6zWynndfI0uf72P56Xzfg+NXuDdJ1hGyfd48AjIKHwKXqW+7FS', 'wq1hTdWiuFVW6gWeSNqaQevhTXOWJyjh3JQb14ab1ENbAWVSoc5fcPK99iywyIh+yvDP/cES78j3oPvn8VfjjWqN0QECZG/otuXJfhtre4wuHjA2nryIcCdjJDAQOpiGnThAiZdrh37bs71KjfujaZGu0nSOSBJv2GdLpGf5PlLqH7NqukyqW8RXWh96Y9hpcSrRSoSX+zGzc2oxoC84rg==', ''),
(70, 79, 'ftp', 'PHYTjUx6PgqJy8IvWlB0zDy4cqL/ljKV7Kv1i9II7tOgpYjJhtomDjXJMxUOfHx0', 'l7BhypuM5SSWrR46zS/HjRLw4DkyNjWQpXkbu+lZsLLfJOMPbQNCiM7FbJ+vk7fow7zr16isNN5llu7maMlnj9L6wjtrNS85WjIrn/QbKwPAMuP1q7vhyb6xuZebrnFIsbumTrrJAbgHNg2mtuh+SUDVn1rlFmJVhlUlqqjL6jduH+zZXSWNsKabgrqiVXUf', 'forpsi.hu'),
(71, 79, 'mysql', 'nXYHdncM8u+uvZSC5zIOyoC+6Q2AkZ0aB+8UhnHm5TGDqwq5By5u8vL47ON4qX0/zJ9U0g8PeWLjV45yIsSfGg==', 'mLt5zVvtoUkABuYz4Pz5aa1eK+BYRNrH7TzhQBMf7I053zqv/8SkFjpTHKYZ1vCXZ8bOIjVopcy0v5UFZ8dVDSJM0oviKxQHeuajjcH5FDMlCw42tL4fpXAnFya9MSlWEX1iskQ/PQ/Gr9FDcZFBCb55U1prXO3HVsC2D9AuMWD0RVOC0wvYrYCPegzNFdGNnmgGRH7jIIlbSLQ12ZisA/xfQ0iY58qNOl+OYeNYYDM=', ''),
(72, 80, 'ftp', 'cOHpB74ea56m24VP0n/5aYlRxzYsxEcbNfc3yVZsPNeHHI0y4R23OG0KYvc8cgpG', 'U0V16PJZHZmhTFL8FSbaO+/8TDR8W0TQzpzF0OIRntJfV2pPGIP757m807BZm9pZfUk6xt2J04x/fWeZzKXsqHW05oYA3wPauvdU9f7F4tEHOl9/vtLYMJTgHNOPR5wKgh41fXA3md2OL0Ah7kkRNPxpi7yBK3mPWC6YU2YpjvHeonoLa5v5dnCl+164ExKnIbpWf6x1Vs3hBBEYSLvRUg==', ''),
(73, 80, 'mysql', 'jw+wQWKMLQIvdu5b32X5mQgmU9MOgKHpQq7fBvT6GXZeX4zAIibb/cW5d0LjxLEH1q5mnDrTTtUHXQaG0CAgfw==', 'ggqK6GmaMJQxsS9rB1LOZeCOD2Jp5tJM0EuFLjaK7mhgzPURI93ikroH3whSILQyOTkDZP+3HeXz3xKRPxwsLpVwiQ0kgSXhTWDI3jRYIOzRydlfjWPKKmGBUOLo/qCdpNPpA1OGVUyiqg0iv2eSmtZofZYDaIyXC83XAtDVoDTWnS7u3Eeysl42CDh7m6bQy2ioYNYF+Kmm0rIjxB6euK0o27TfKsCqxkN+l/CebzI=', ''),
(74, 80, 'admin', '5YxUcw1zR79Otjh7KTLOF16cYoRfQ30vM/YtX0J5u+8dnq0z0bVZjzU4pxihAt0v', 'e1z9ZBlX4+7+cdsKJE0vpA0LHyQn08VxJueP3V8RNfMEjcMRWgBIWZppA40eI+FABwdIa/KcqI9pj1CnviL9NkjnxaBxssJJ+es98oJTOnySRuSDrcO+Eo8Imz7LLVEO2KvROzUs0pX+oChAnfZsSYVRic27xGkDvqVBrrShTSyf4uCB9xyjTUa7481D1OSGr3UJ2tljbO1nJqKLOF6PcQ==', ''),
(75, 64, 'Joomla admin', '7YfK3yriVEcTHXkklD3oWDxjLDNNj0FV4sbT+TrSS4ZZGFOKYmdtgb/lMYdbB1hDHuEVLmT4L9/+cQIXvFjsMA==', 'cktKGVFUtJu3SZkjIJwuh0PgeWIz2D35CmcnrOAGiaEYj2PK4aWn59R7NHH3Uy+3vofuc9+JRTtZqrL/BtJ/HBV8kljUrDUlnZTG/WiNP9LjQiXRdgXEQyUdf7QrT2KZMVtp0yWsb7EpJUQ4R3jWmZkKtwVPBDMKkECuwzfOdRVIHo7kF/a4KdnLrdORRenC', ''),
(76, 65, 'Joomla admin', 'afuG2z1RwuQOYTrN+cTruLgR0vNsPZ5TjECSRNEMvsmitLPggFS0a5HmUPPtIOnWUHqOfmXsYYQG1K1j1yzpXA==', 'GKrpX1UaRRpTiOHWWrVzm5wdNnjpRFFiwCcHz9hnWZGCRkXbaimF2l7Cob66vNAeAvd4Jxol+9MwyZjie/94FWTjApOx22sghOpWc4cHcKQ9kVVdFXZJvnvZm2jbjXFSxjAIT9oRrKoQUT6gTIDHjZrsEi5qslFjA3z8xilZPPwdAYxkDAPjznkFVoUClr5y', ''),
(77, 66, 'Joomla admin', 'hU7gMUunZNgIg6yBB8Iwm5CuJIiuIZ/LYHjMiJv51isgkDNXkE78vkCACPDrBlG5qcHLlwR2UnjEQ8FMSi6OlA==', 'CV4bbEaYHgAZ/ITjMSeQEC7davDh+9aVDvfdYj2f78ZOJCNZUzHISTEbACpYjhdHNuhzq2TetCOkX7nO5dweLy20AQ3/cmLXz4E3Na5F3TZ4f/WtO3Z9bt32P6S1y3GTSOUZTg6bunXunGc48Ydf97yb50bkwwbzCAzwUokdcveDiWDTVQUuSqTbbHkyuEIN', ''),
(78, 67, 'Joomla admin', 'MbovlBW/nV5z9ATobaO2DnCm4+7h6+gr7wbcc+cfElfzPdhMcvdWCJdfgPfegQpHviVC0SUGkfx0raOXPeVZAg==', 'krfnhBZjRd3pyhyYCiT0kNe8tJi2DRb6MdzCLLlU6d1PQTe3UNKRA6h728hiVtZJgReszw2A9DN37nyO1i0UooHpkYbBnTkMoCwPmFiyvIlMLjWXyyGIPXK7YBeEGrH0D6rFuIB2liRPJu0Sbn97GtFY2SegmeHDnKNPRShv8DJE1wDAO8eyoWi///2MYpfi', ''),
(79, 68, 'Joomla admin', 'ZzIfTR7lwIkls1OHL1e8AknGy01LXKGiGZixc1v5xyWaFFrH5ijH9VtNQpuDNZEG6ssE1lTHwkpLsQmTjafdfg==', 'TN/VSqPC4BQ8iPnTGkygp7SSs5f+XN65Aox3A3TqZeQOzlGWBQA1uQD56SdiafeRwFowVqJuMduld8xrIsfMVu00TPb5EE8vfUGtD4V4ThpopK7FZwTLBQt+LdesLhkqf4cppDsA2ocKqBe4P7MZUP3xBiw/kXAZjwXz0rh0oLyEgDjpHds3qJ7Ryn/tJqzD', ''),
(80, 69, 'mysql zoldkor.net', 'uQBnhCYdyFDbuLFapIQ1ibuOor3PbSHtwOVh8poe2xPipOf1eeDrB/a3riMzyhxDJCgCMoONDdx29WimMTvp/Q==', 'MzcuqVweUKxMjBbVa1ppxLBQflG6m5EDRr6kla8OjFgu2So7x8IClaTv2dbnc54isNbeUVZjRwmW55lWeTZbLFRE7rsJ43uNJU/C6EehLGmYm9TTbtQpSSTMd4Yf3vMXNcqis2J1ezaK99o/9BWFQXH+jNa8gyOdZGWlbmH1wDomwYMdfQ+ck+8zhqRf8vmifeaNYJrJEPgUJlAcLrnE/9BNd5izX7nsjWFfRE3Mrdk=', ''),
(81, 69, 'Joomla admin', 'juWIjPKAuknIv1ixSXltg6A2aPdys6q0y+cEE4VQgyfUViaJEc7PCHHa+ZvlO+Nq9tPi0PoludUvTNjurANuBQ==', 'nor1Gt5lG65o4hkb6zroQpKrY7aY+hJYcqc+HWp/BWlO0qNccccE7bnJbhCxSz8NsvpWCRx0jlLlEGoa2bceRbMItYIL8Vf9pz3uaDeEcLTH8TUFc94ASo6n+K5mOBulL5wkswDv5efrQjydIYQM6kEeaJPSMKJiDImpywsXLSdnnUPm+x1ZejHrViqN4WWZ', ''),
(82, 69, 'mysql onkentes.zoldkor.net', 'hgJnrBV3eG6/P/PhzsDQz+uswza0psFWZ5NZExXHQb7RsuUcR/M6XhU0F+Iaik1e7xX0LmQk7s8EwUPZ9FzM2w==', 'XVwNjPCtJ/CQ0ugiUKEj4UEeiqDYFLKA25FWKaMPQ2UoA2eVVdshG0CzXg/QhZmofp6NymILbABdod2+kRDUgaTZa6s2noFOSv4YT2uMk1CuwKFfrp9GAAvR2NyWRr39KtNArefsJ9uqM3iyBnShluActND8qbecFc4/YFcJ6a0YYt4mZNweHMIH573lEEgmBuM0rYgr7Gp2pbXYuM71K8zOLEr4u+ljmy/G9o6jJM0=', ''),
(83, 69, 'mysql neegesdel.zoldkor.net', '1CAGxEYRRTw6zMqUVifcfLhSax9hdrUr2uV3+HNcTl+hbx1fbNVARD8jrebNQuCMmzEXCwbWsxNcZZ2P4c2vSQ==', 'imvADnXM2kVYVzaWb1TJQsJrkmQKL5PMtjFBgGJI8JgCpp/Wu/IYDEhqyRuR+fiy1YfSc/jX1pr69XljVALFoQ9wX0LUDE2tnIKy73mfwKBEuIn1f36+kSWc0z3VY6vw0M+byiDlUJrPMiyMP09KnD/GnfC3uCf8eVMMaBQASQ0qHc5FFYOEOYyyttsbR2nfzUC0KnVAtQfn83o7EXp4nRFCYv/613bkRlJCmZp75Gw=', ''),
(84, 73, 'mysql', 'xxTm/ia6Ih5op3HyIXD4OC3jETWsfihvjQNTTx00Y11k1/2QX1kKyvjy2KOCxW7OabJFf5sRZxn/GZS6LAvOUg==', 'lAcRW75MmdVb8kVAC4g9olnye2VXnSePnH51/3h2k1mCyRbqdHXgBpuZ/Z+28CVj8sWvmA6kjR3prOtXDUTi07EQy/hz7CpJ4E7f6uzog+T23R4M1KzfQUaPYKbYrzwiZPxYwThHvMgBMbvfSenSQfIwMi8qwElaFypLlTjtNKLsUi0l0YeWMq+cbNGI61s23hY29om+P7YSmeotAk1jOvxdYq4/DHd8fYlGUtGB3bfZR6YsStP4FPBvgD8KDnpT', ''),
(85, 73, 'ftp', 'uVRiDBSxNAdbf6iwyXjafk0air0Y2Zl9ESlrh9iu8Hcejr/89NAI5izhSr4/sf73', '0d7QUxj5TF8dpHnEUwc7/L6J5EXqp5eJFOoNDVAYBauUytM0FH/Qj2byhqN3RrR6NFzMcCUu7t1e4dxgnGDUoygqcDJTGZ6HdjvpcANs3cUOxETy4OnVbqY7g27piTM96D3uQxF2Bmi25xyQPk6W0vLWS/OGgDfsUcPbv3FP3JDdchzUEoEvGVJMQZva21ZjhvE5vr3HGEG8IBVYrT9sAQ==', ''),
(86, 73, 'Joomla admin', 'WzJzo4xPSIHm/X8pngfd1FwtfhB8YZI05MUXxp6R3c/cLLME/s1ccQY9WWLU+YLtHLKcAetEVnXXd0ldmtxx0Q==', 'zfvR+Bgm/EkxsDf+uCl49qqWaVpGZhXqv4bE0/M8rL6VDbXEP0XytIvbLTO81G1JziA9W8KSfp3MoYc1DI+5A1gK3WJx8Wvhsu+JApwdRm0sU8ecFI0ZViO8ADgYOiV1v9ad3WHYH5nq9XX7awXS64DTmE4V1feGWEBtSo1DBztSM9KCI8mr92vxo0ytPMGc', ''),
(87, 81, 'ftp', 'W5beiBibCOeQG57d7EosB0IYA5uZhZSTreevwmRGPTstZWDANRpotR+vdbmvaEjG', 'H6lSGKTq4vdEWEKrVShh2gF1Q7nmM1Objd3EuB2MW3ge+lXomEJBGu9njkji/aRhBbLTuHiXGWWmka22mNQ9U0lB85nFUDOnDeWY7GuhVKL5seTlJKvcNpx4nA5zdpHZ+FkHnbcenNTZppM01eXnxB4UDTXSqCGfLMkqsJbKnyUpRii7DJP/zWEoBdH7eg+Zbx+E0SO/hgz4KbLHGgttGg==', ''),
(88, 81, 'mysql', 'ZCvLcAGjHm+jQHkmGTlbxZ1NPMWYOnXCNj8YjcZFz1+hCSNruajc06Y8FwkCO+p6jBSOvYCSlf4yffO1zZE02A==', '5436IY4Tb+tWgJhMLWetl3E+JXDeBVBiXKA0J2C7PwqaxoomH70cjidshCGxQUocvlVdx6QfvqPzFTwwh5uKtOSQ8I57i8CNVy4wwxUcy5YXE2UYkduzYxevlrXgnpmfdTXwhl8zqmk30SSMKObjtECopuapOxXS7sob9lr+WxsgM5eeEpgUqRIR+RLBn9BUnWLC9psyy0v1JIx35Phx4qsQQXP2BH+nY6sgmXHmGe1HplV5w0tGx2+0u6FZ/Vse', ''),
(89, 81, 'Joomla admin', 'oO6NjsHWNzuabhYQ1FThywgNT/RApfa0KD6v2KLgsdbP/ewVrSaeos7d/iKUQF+JDULqoCLtgutlvPV1zJZCLA==', '2PI9DcScXHXwne2ytT6yW8CunbYpB1OAGZwzOcybiAPyymIlwnBGUBYv2MmyAEMl894r6l9EWg6yrG7vJsugB9VapJqf/l9kwg9Ql8kVHA8Rc40w5V65aN+GYXdaCbjw7ci8QgKQ02LK2h0tkalJsMmMph4ygzIV9reikBAMprQuL4G/cx9LkESAxBBHAbUc', ''),
(110, 68, 'Teszt hozz&aacute;f&eacute;r&eacute;sek', 'wv6dNEumSrMTpOUbDq2eE8YfxJwEgZFrQHnq8YP8izg=', '86Bm4Ccx2e3UfBHxyiEX7R7ctdbGuMZlWQcu6nr8UPc=', 'Komment 123'),
(111, 68, 'asd', 'GndXo5rtheTyOJ24JBXmV2N1cnlISzqsjXX/ZfbXt44=', 'lGCRPO6u6MS1Q8U+g1tFKpuUNBulDiE5pZQr6eABNLg=', ''),
(113, 68, 'teszt', 'nw5lnSOIwtQ9PuN9dfvje1LaBCitJicyLYLN8Ymp+io=', 'hfUkCsN4THZeU1QpWHfQkfLDRgxDBRlDsQKz2mGW4sOJq5vmu762l0boLOM7lKVw/6jB7KdGfBG5s/5lHYV8Vw==', '');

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
) ENGINE=InnoDB AUTO_INCREMENT=38 DEFAULT CHARSET=utf8;

--
-- A tábla adatainak kiíratása `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `firstname`, `lastname`, `email`, `rank`, `reg_date`) VALUES
(36, 'nagybalint', 'b826509cfe1a96a4e56aa7fd76e8d73f5e6df30c710e272d304feadbb0d9e8c7e8dc85cbae9dae439ac961ff18c6a556de16e0540e159c0c0c63ecb4aa8c9818', 'B&aacute;lint', 'Nagy', 'nagy.balint.tr@gmail.com', 1, '2017-10-07 13:59:47'),
(37, 'matula', '9340d060213ef9345389c40523ae41cd48889192861c03a9e1867c19fd83b6c3ac5992c6c2b3a26ad05544190b811530f65ed60ccf98894ebfcd02a0211b57a7', 'Szilvia &Eacute;va', 'Matula', 'matula@intermedius.hu', 1, '2017-12-26 18:18:59');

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT,AUTO_INCREMENT=82;
--
-- AUTO_INCREMENT a táblához `passwords`
--
ALTER TABLE `passwords`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT,AUTO_INCREMENT=114;
--
-- AUTO_INCREMENT a táblához `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT,AUTO_INCREMENT=38;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
