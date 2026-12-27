from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

cities = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

while True:
    input("Enter to travel to a surprise city")
    name = random.choice(list(cities))
    x, y = cities[name]
    robot.go_to(x, y, 45)
    input("Enter to see the answer")
    robot.screen(GREEN)
    robot.text(name)
