from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

cities = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

while True:
    target = input("Which city are you going to? ").upper()
    if target in cities:
        x, y = cities[target]
        robot.note(76, 300)
        robot.go_to(x, y, 45)
        robot.image("happy")
    else:
        robot.image("no")
