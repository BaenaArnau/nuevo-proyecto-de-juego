<?xml version="1.0" encoding="UTF-8"?>
<tileset version="1.10" tiledversion="1.11.2" name="prueba" tilewidth="16" tileheight="16" tilecount="242" columns="22">
 <image source="../Terrain (16x16).png" width="352" height="176"/>
 <tile id="6">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="7">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="8">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="9">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="10">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="28">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="29">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="30">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="31">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="32">
  <objectgroup draworder="index" id="2">
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="50">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="51">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="52">
  <objectgroup>
   <object id="1" name="HitBox" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <tile id="94">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="95">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="96">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="97">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="98">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="116">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="117">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="118">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="119">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="120">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="138">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="139">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="140">
  <properties>
   <property name="_hit" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="202">
  <objectgroup draworder="index" id="2">
   <object id="1" x="0" y="0" width="16" height="16"/>
  </objectgroup>
 </tile>
 <wangsets>
  <wangset name="Grass Terrain" type="mixed" tile="7">
   <wangcolor name="Dirt" color="#ff0000" tile="29" probability="1"/>
   <wangcolor name="Grass" color="#00ff00" tile="7" probability="1"/>
   <wangtile tileid="6" wangid="0,0,2,1,1,0,0,0"/>
   <wangtile tileid="7" wangid="0,0,2,1,1,1,2,0"/>
   <wangtile tileid="8" wangid="0,0,0,0,1,1,2,0"/>
   <wangtile tileid="9" wangid="1,1,1,0,1,1,1,1"/>
   <wangtile tileid="10" wangid="1,1,1,1,1,0,1,1"/>
   <wangtile tileid="28" wangid="1,1,1,1,1,0,0,0"/>
   <wangtile tileid="29" wangid="1,1,1,1,1,1,1,1"/>
   <wangtile tileid="30" wangid="1,0,0,0,1,1,1,1"/>
   <wangtile tileid="31" wangid="1,0,2,1,1,1,1,1"/>
   <wangtile tileid="32" wangid="1,1,1,1,1,1,2,0"/>
   <wangtile tileid="50" wangid="1,1,1,0,0,0,0,0"/>
   <wangtile tileid="51" wangid="1,1,1,0,0,0,1,1"/>
   <wangtile tileid="52" wangid="1,0,0,0,0,0,1,1"/>
  </wangset>
  <wangset name="Lifess Terrain" type="mixed" tile="-1">
   <wangcolor name="Vacio" color="#ff0000" tile="199" probability="1"/>
   <wangcolor name="Hojas" color="#00ff00" tile="-1" probability="1"/>
   <wangcolor name="esquina" color="#0000ff" tile="-1" probability="1"/>
   <wangtile tileid="176" wangid="0,0,2,1,2,0,0,0"/>
   <wangtile tileid="177" wangid="0,0,2,1,1,1,2,0"/>
   <wangtile tileid="178" wangid="0,0,0,0,2,1,2,0"/>
   <wangtile tileid="179" wangid="1,1,2,0,2,1,1,1"/>
   <wangtile tileid="180" wangid="1,1,1,1,2,0,2,1"/>
   <wangtile tileid="198" wangid="2,1,1,1,2,0,0,0"/>
   <wangtile tileid="199" wangid="1,1,1,1,1,1,1,1"/>
   <wangtile tileid="200" wangid="2,0,0,0,2,1,1,1"/>
   <wangtile tileid="201" wangid="2,0,2,1,1,1,1,1"/>
   <wangtile tileid="202" wangid="2,1,1,1,1,1,2,0"/>
   <wangtile tileid="220" wangid="2,1,2,0,0,0,0,0"/>
   <wangtile tileid="221" wangid="1,1,2,0,0,0,2,1"/>
   <wangtile tileid="222" wangid="2,0,0,0,0,0,2,1"/>
  </wangset>
 </wangsets>
</tileset>
