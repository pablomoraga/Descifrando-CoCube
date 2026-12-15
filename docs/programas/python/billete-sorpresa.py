from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

ciudades = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

while True:
    destino = input("¿A qué ciudad vas? ").upper()
    if destino in ciudades:
        x, y = ciudades[destino]
        robot.nota(76, 300)
        robot.ve_a(x, y, 45)
        robot.imagen("happy")
    else:
        robot.imagen("no")
