from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

spots = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

command = ["HUELVA", "SEVILLA", "CADIZ", "MALAGA", "CORDOBA", "JAEN", "GRANADA", "ALMERIA"]

robot.go_to(*spots[command[0]], 45)
start = time.time()
for city in command:
    robot.go_to(*spots[city], 45)
robot.text(f"{time.time() - start:.0f} s", size=8)
